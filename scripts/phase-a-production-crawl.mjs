import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const origin = new URL(process.env.PHASE_A_ORIGIN ?? 'https://www.silentledger.co.in');
const expectedCanonicalOrigin = new URL(process.env.PHASE_A_CANONICAL_ORIGIN ?? origin.origin)
  .origin;
const output =
  process.env.PHASE_A_CRAWL_OUTPUT ?? 'test-results/phase-a-audit/production-crawl.json';
const checkedAt = new Date().toISOString();
const externalLinks = new Set();
const localTargets = new Set();
const routes = [];
const targetChecks = [];
const errors = [];
const securityHeaders = [
  'strict-transport-security',
  'content-security-policy',
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
];

async function request(url, method = 'GET') {
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(15000),
  });
  return response;
}

function urls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) => match[1].trim());
}

function attrs(html, tag, attribute) {
  const values = [];
  for (const match of html.matchAll(
    new RegExp(`<${tag}\\b[^>]*\\b${attribute}\\s*=\\s*(["'])(.*?)\\1`, 'gi'),
  )) {
    values.push(match[2].replaceAll('&amp;', '&'));
  }
  return values;
}

function meta(html, name, attribute = 'name') {
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}=["']${name}["'])[^>]*\\bcontent=["']([^"']*)["'][^>]*>`,
    'i',
  );
  return html.match(pattern)?.[1]?.replaceAll('&amp;', '&') ?? null;
}

function canonical(html) {
  return (
    attrs(html, 'link', 'href').find((href, index) => {
      const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
      return /\brel=["']canonical["']/i.test(linkTags[index] ?? '');
    }) ?? null
  );
}

const robotsResponse = await request(new URL('/robots.txt', origin));
const robots = await robotsResponse.text();
const indexUrl = urls(await (await request(new URL('/sitemap-index.xml', origin))).text())[0];
if (!indexUrl) throw new Error('Could not locate the advertised sitemap index child URL.');
const indexResponse = await request(new URL('/sitemap-index.xml', origin));
const childUrls = urls(await indexResponse.text());
const sitemapUrls = [];
for (const childUrl of childUrls) {
  const child = new URL(childUrl);
  const checkedChildUrl =
    child.origin === expectedCanonicalOrigin && origin.origin !== expectedCanonicalOrigin
      ? new URL(`${child.pathname}${child.search}`, origin)
      : child;
  const response = await request(checkedChildUrl);
  if (!response.ok)
    errors.push({ type: 'sitemap', url: checkedChildUrl.href, status: response.status });
  sitemapUrls.push(...urls(await response.text()));
}

const routeUrls = [
  ...new Set(
    sitemapUrls.map((value) => {
      const url = new URL(value);
      if (url.origin === expectedCanonicalOrigin && origin.origin !== expectedCanonicalOrigin)
        return new URL(`${url.pathname}${url.search}`, origin).href;
      return url.href;
    }),
  ),
];
const inspectedRoutes = new Set();
for (let routeIndex = 0; routeIndex < routeUrls.length; routeIndex += 1) {
  const routeUrl = routeUrls[routeIndex];
  if (inspectedRoutes.has(routeUrl)) continue;
  inspectedRoutes.add(routeUrl);
  try {
    const response = await request(routeUrl);
    const contentType = response.headers.get('content-type') ?? '';
    const finalUrl = response.url;
    const record = {
      requestedUrl: routeUrl,
      status: response.status,
      finalUrl,
      redirected: finalUrl !== routeUrl,
      contentType,
      title: null,
      description: null,
      canonical: null,
      robots: null,
      links: [],
      assets: [],
    };
    if (contentType.includes('text/html')) {
      const html = await response.text();
      record.title =
        html
          .match(/<title[^>]*>(.*?)<\/title>/is)?.[1]
          ?.replace(/\s+/g, ' ')
          .trim() ?? null;
      record.description = meta(html, 'description');
      record.canonical = canonical(html);
      record.robots = meta(html, 'robots');
      for (const href of attrs(html, 'a', 'href')) {
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:'))
          continue;
        const url = new URL(href, finalUrl);
        if (url.origin === origin.origin) {
          const targetUrl = url.href.split('#')[0];
          localTargets.add(targetUrl);
          if (!/\.[a-z\d]{2,8}$/i.test(url.pathname) && !routeUrls.includes(targetUrl))
            routeUrls.push(targetUrl);
        } else if (url.protocol === 'http:' || url.protocol === 'https:')
          externalLinks.add(url.href);
        record.links.push(url.href);
      }
      for (const attribute of ['src', 'srcset']) {
        for (const value of attrs(html, 'img', attribute)) {
          for (const candidate of value
            .split(',')
            .map((item) => item.trim().split(/\s+/)[0])
            .filter(Boolean)) {
            const url = new URL(candidate, finalUrl);
            if (url.origin === origin.origin) localTargets.add(url.href);
            record.assets.push(url.href);
          }
        }
      }
      for (const selector of [
        ['script', 'src'],
        ['link', 'href'],
      ]) {
        for (const value of attrs(html, selector[0], selector[1])) {
          const url = new URL(value, finalUrl);
          if (
            url.origin === origin.origin &&
            /\.(?:css|js|woff2?|png|jpe?g|webp|svg|json)(?:[?#]|$)/i.test(url.href)
          )
            localTargets.add(url.href);
          if (url.origin !== origin.origin) externalLinks.add(url.href);
        }
      }
      if (response.ok && (!record.title || !record.description))
        errors.push({
          type: 'missing-metadata',
          url: routeUrl,
          title: record.title,
          description: record.description,
        });
      if (
        response.ok &&
        (!record.canonical || new URL(record.canonical, origin).origin !== expectedCanonicalOrigin)
      )
        errors.push({ type: 'canonical', url: routeUrl, canonical: record.canonical });
    }
    if (!response.ok) errors.push({ type: 'route-status', url: routeUrl, status: response.status });
    routes.push(record);
  } catch (error) {
    errors.push({ type: 'route-request', url: routeUrl, error: String(error) });
  }
}

for (const target of localTargets) {
  try {
    const response = await request(target, 'HEAD');
    const record = {
      url: target,
      status: response.status,
      finalUrl: response.url,
      redirected: response.url !== target,
    };
    targetChecks.push(record);
    if (!response.ok) errors.push({ type: 'internal-link-or-asset', ...record });
  } catch (error) {
    targetChecks.push({ url: target, error: String(error) });
    errors.push({ type: 'internal-link-or-asset', url: target, error: String(error) });
  }
}

const externalChecks = [];
for (const target of externalLinks) {
  try {
    const response = await request(target, 'HEAD');
    externalChecks.push({
      url: target,
      status: response.status,
      finalUrl: response.url,
      redirected: response.url !== target,
    });
  } catch (error) {
    externalChecks.push({ url: target, error: String(error) });
  }
}

const headersResponse = await request(origin);
const headers = Object.fromEntries(
  securityHeaders.map((name) => [name, headersResponse.headers.get(name)]),
);
const notFoundResponse = await request(new URL('/__phase_a_not_found_check__', origin));
const sitemapStatus = indexResponse.status;
const robotsStatus = robotsResponse.status;
const rssResponse = await request(new URL('/rss.xml', origin));
if (robotsStatus !== 200) errors.push({ type: 'robots-status', status: robotsStatus });
if (rssResponse.status !== 200) errors.push({ type: 'rss-status', status: rssResponse.status });
if (rssResponse.headers.get('content-type')?.split(';')[0].trim() !== 'application/rss+xml') {
  errors.push({ type: 'rss-content-type', contentType: rssResponse.headers.get('content-type') });
}
if (notFoundResponse.status !== 404)
  errors.push({
    type: 'not-found-status',
    status: notFoundResponse.status,
    finalUrl: notFoundResponse.url,
  });

const browserErrors = [];
const analyticsRequestsBeforeConsent = [];
const browser = await chromium.launch();
try {
  for (const theme of ['dark', 'light']) {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
    await context.addInitScript(
      (value) => localStorage.setItem('silent-ledger-theme', value),
      theme,
    );
    const page = await context.newPage();
    page.on('console', (message) => {
      if (message.type() === 'error')
        browserErrors.push({ theme, route: new URL(page.url()).pathname, message: message.text() });
    });
    page.on('pageerror', (error) =>
      browserErrors.push({ theme, route: new URL(page.url()).pathname, message: error.message }),
    );
    page.on('request', (request) => {
      if (/googletagmanager\.com|google-analytics\.com/i.test(request.url()))
        analyticsRequestsBeforeConsent.push({
          theme,
          route: new URL(page.url()).pathname,
          url: request.url(),
        });
    });
    for (const routeUrl of routeUrls) {
      const url = new URL(routeUrl);
      if (!url.pathname.endsWith('/') || /\.(?:txt|xml)$/.test(url.pathname)) continue;
      const response = await page.goto(url.href, { waitUntil: 'networkidle', timeout: 30000 });
      if (!response?.ok())
        browserErrors.push({
          theme,
          route: url.pathname,
          message: `Browser navigation status ${response?.status() ?? 'no response'}`,
        });
    }
    await page.close();
    await context.close();
  }
} finally {
  await browser.close();
}
if (browserErrors.length)
  errors.push(
    ...browserErrors.map((finding) => ({ type: 'browser-console-or-navigation', ...finding })),
  );
if (analyticsRequestsBeforeConsent.length)
  errors.push(
    ...analyticsRequestsBeforeConsent.map((finding) => ({
      type: 'analytics-request-before-consent',
      ...finding,
    })),
  );
const result = {
  checkedAt,
  origin: origin.origin,
  robots: { status: robotsStatus, text: robots },
  sitemap: { indexStatus: sitemapStatus, urlCount: routeUrls.length, urls: routeUrls },
  routes,
  internalLinksAndAssets: targetChecks,
  externalLinks: externalChecks,
  browserErrors,
  analyticsRequestsBeforeConsent,
  notFound: { status: notFoundResponse.status, finalUrl: notFoundResponse.url },
  rss: { status: rssResponse.status, contentType: rssResponse.headers.get('content-type') },
  securityHeaders: {
    checkedUrl: headersResponse.url,
    status: headersResponse.status,
    values: headers,
    missing: Object.entries(headers)
      .filter(([, value]) => !value)
      .map(([name]) => name),
  },
  errorCount: errors.length,
  errors,
};
await mkdir(output.slice(0, output.lastIndexOf('/')), { recursive: true });
await writeFile(output, JSON.stringify(result, null, 2));
console.log(
  `Production crawl: ${routes.length} sitemap routes, ${targetChecks.length} internal links/assets, ${externalChecks.length} external links, ${errors.length} findings.`,
);
console.log(`Security headers missing: ${result.securityHeaders.missing.join(', ') || 'none'}`);
if (sitemapStatus !== 200 || robotsStatus !== 200 || errors.length) process.exitCode = 1;

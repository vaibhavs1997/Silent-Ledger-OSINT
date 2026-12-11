import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

if (process.env.PUBLIC_GA4_ENABLED === 'true') {
  throw new Error(
    'GA4 is on hold and its runtime is excluded from the CSP. Keep PUBLIC_GA4_ENABLED=false until a separately approved integration and CSP change.',
  );
}

const config = JSON.parse(await readFile('vercel.json', 'utf8'));
const policy = config.headers
  ?.flatMap((entry) => entry.headers ?? [])
  .find((header) => header.key.toLowerCase() === 'content-security-policy')?.value;

if (!policy) {
  throw new Error('vercel.json must define a Content-Security-Policy header.');
}

const scriptSources = policy
  .split(';')
  .map((directive) => directive.trim())
  .find((directive) => directive.startsWith('script-src '));

if (!scriptSources) {
  throw new Error('Content-Security-Policy must define a script-src directive.');
}

const allowedSources = new Set(scriptSources.split(/\s+/).slice(1));
const htmlFiles = [];

async function collectHtmlFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectHtmlFiles(entryPath);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      htmlFiles.push(entryPath);
    }
  }
}

await collectHtmlFiles('dist');

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const scripts = html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi);

  for (const [, attributes, body] of scripts) {
    if (/\bsrc\s*=/.test(attributes) || !body) continue;

    const type = attributes.match(/\btype\s*=\s*['"]?([^\s'"]+)/i)?.[1]?.toLowerCase();
    if (type && !['module', 'text/javascript', 'application/javascript'].includes(type)) {
      continue;
    }

    const hash = createHash('sha256').update(body).digest('base64');
    const source = `'sha256-${hash}'`;
    if (!allowedSources.has(source)) {
      throw new Error(`CSP is missing ${source} required by inline script in ${file}.`);
    }
  }
}

console.log(`CSP hashes validated for ${htmlFiles.length} generated HTML pages.`);

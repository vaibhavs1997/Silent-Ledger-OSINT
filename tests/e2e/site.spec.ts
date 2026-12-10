import { expect, test } from '@playwright/test';

const publicRoutes = [
  ['/intelligence', 'Intelligence'],
  ['/categories', 'Categories'],
  ['/categories/geopolitics-strategy', 'Geopolitics & Strategy'],
  ['/categories/global-economy-trade', 'Global Economy & Trade'],
  ['/categories/technology-strategic-resources', 'Technology & Strategic Resources'],
  ['/categories/india-south-asia', 'India & South Asia'],
  ['/vault', 'Data Vault'],
  ['/research', 'Research Dossiers'],
  ['/archive', 'Intelligence Archive'],
  ['/signals', 'Emerging Signals'],
  ['/newsletter', 'Newsletter'],
  ['/about', 'About the Ledger'],
  ['/methodology', 'Research Methodology'],
  ['/editorial-policy', 'Editorial Policy'],
  ['/corrections', 'Corrections Policy'],
  ['/contact', 'Contact'],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms of Use'],
  ['/disclaimer', 'Disclaimer'],
] as const;

test('briefing homepage preserves the public experience', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/The Briefing/);
  await expect(page.getByRole('heading', { name: 'The Briefing' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'No published briefs' })).toBeVisible();
  await expect(page.getByText('U.S. Treasury marketable debt average rate')).toBeVisible();
  await expect(page.getByText('Verified snapshot').first()).toBeVisible();
  await expect(page.getByRole('link', { name: /The New Geography/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'VAULT', exact: true })).toHaveAttribute(
    'href',
    '/vault',
  );
  await expect(page.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
    'href',
    '#main-content',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.silentledger.co.in/',
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    'https://www.silentledger.co.in/',
  );
});

test('existing public routes remain available', async ({ page }) => {
  for (const route of ['/vault', '/about', '/briefs/supply-chain-fragmentation.md']) {
    const response = await page.goto(route);
    expect(response?.ok(), `${route} should respond successfully`).toBeTruthy();
  }

  await expect(
    page.getByRole('heading', { name: 'This sample entry is not published' }),
  ).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
});

test('About page covers the editorial mission and stays within the homepage shell', async ({
  page,
}) => {
  await page.goto('/about');
  await expect(page).toHaveTitle(/About Silent Ledger/);
  await expect(page.getByRole('heading', { name: 'About the Ledger', level: 1 })).toBeVisible();
  await expect(page.getByText('Beyond Headlines. Beneath the Surface.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Our Purpose' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Our Mission' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Research areas' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Our Research Approach' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The Silent Ledger Ecosystem' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Who We Serve' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Careful claims. Visible limits.' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Build a more useful public record over time.' }),
  ).toBeVisible();
  await expect(page.locator('[data-purpose-grid] > article')).toHaveCount(2);
  await expect(page.locator('[data-research-categories] > a')).toHaveCount(4);

  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
      main: document.querySelector('main')?.getBoundingClientRect().width,
      mainLeft: document.querySelector('main')?.getBoundingClientRect().left,
      paddingLeft: getComputedStyle(document.querySelector('main')!).paddingLeft,
      paddingRight: getComputedStyle(document.querySelector('main')!).paddingRight,
      purposeCards: [...document.querySelectorAll('[data-purpose-grid] > article')].map((card) => {
        const { x, y, width } = card.getBoundingClientRect();
        return { x, y, width };
      }),
      categoryColumns: getComputedStyle(
        document.querySelector('[data-research-categories]')!,
      ).gridTemplateColumns.split(' ').length,
    }));
    expect(dimensions.page).toBe(dimensions.viewport);
    expect(dimensions.main).toBeGreaterThan(0);

    await page.goto('/');
    const homepageShell = await page.evaluate(() => {
      const main = document.querySelector('main')!;
      return {
        width: main.getBoundingClientRect().width,
        left: main.getBoundingClientRect().left,
        paddingLeft: getComputedStyle(main).paddingLeft,
        paddingRight: getComputedStyle(main).paddingRight,
      };
    });
    expect(dimensions.main).toBe(homepageShell.width);
    expect(dimensions.mainLeft).toBe(homepageShell.left);
    expect(dimensions.paddingLeft).toBe(homepageShell.paddingLeft);
    expect(dimensions.paddingRight).toBe(homepageShell.paddingRight);
    expect(dimensions.purposeCards[0]?.width).toBe(dimensions.purposeCards[1]?.width);
    if (width < 640) {
      expect(dimensions.purposeCards[1]?.y).toBeGreaterThan(dimensions.purposeCards[0]?.y ?? 0);
      expect(dimensions.categoryColumns).toBe(1);
    } else if (width < 1024) {
      expect(dimensions.purposeCards[0]?.y).toBe(dimensions.purposeCards[1]?.y);
      expect(dimensions.categoryColumns).toBe(2);
    } else {
      expect(dimensions.categoryColumns).toBe(4);
    }
    await page.goto('/about');
  }

  await expect(page.getByRole('link', { name: 'Browse categories →' })).toHaveAttribute(
    'href',
    '/categories',
  );
  await expect(page.getByRole('link', { name: /Read the research methodology/ })).toHaveAttribute(
    'href',
    '/methodology',
  );
});

test('Data Vault exposes verified details, history, filtering, and unavailable states', async ({
  page,
}) => {
  await page.goto('/vault');
  await expect(page.getByRole('heading', { name: 'Data Vault' })).toBeVisible();
  await expect(page.getByText('India consumer price inflation')).toBeVisible();
  await expect(page.getByText('Global Food Price Index')).toBeVisible();
  await page.getByRole('link', { name: 'View indicator' }).first().click();
  await expect(page.getByRole('heading', { name: /Treasury marketable/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /trend/i })).toBeVisible();
  await expect(page.getByRole('table')).toBeVisible();
  await page.getByLabel('Period').selectOption('5');
  await expect(page.locator('[data-observation-row]:visible')).toHaveCount(5);

  await page.goto('/vault?category=shipping-and-trade');
  await expect(page.getByText('Baltic Dry Index')).toBeVisible();
  await page
    .locator('[data-indicator-card][data-category="shipping-and-trade"]')
    .getByRole('link', { name: 'View indicator' })
    .click();
  await expect(
    page.getByText('No redistribution licence or permission is available'),
  ).toBeVisible();
});

test('draft entries are not publicly routable or listed', async ({ page }) => {
  const draftResponse = await page.request.get('/intelligence/phase4-draft-fixture');
  expect(draftResponse.status()).toBe(404);

  for (const route of [
    '/',
    '/intelligence',
    '/categories',
    '/archive',
    '/research',
    '/vault',
    '/signals',
  ]) {
    await page.goto(route);
    await expect(page.getByText('Phase 4 Draft Exclusion Fixture', { exact: false })).toHaveCount(
      0,
    );
    await expect(page.locator('a[href*="phase4-draft-fixture"]')).toHaveCount(0);
  }
});

test('article citation links resolve to source references and expose article metadata', async ({
  page,
}) => {
  await page.goto('/intelligence/__citation-render-test');

  await expect(page.getByRole('heading', { name: 'Citation renderer test fixture' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/intelligence\/__citation-render-test$/,
  );
  const structuredDataTypes = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map(
        (script) => (JSON.parse(script.textContent ?? '{}') as { '@type'?: string })['@type'],
      ),
    );
  expect(structuredDataTypes).toContain('Article');

  const citation = page.getByRole('link', { name: 'Citation 1' });
  await expect(citation).toHaveAttribute('href', '#source-iana-example-domains');
  await citation.click();
  await expect(page).toHaveURL(/#source-iana-example-domains$/);
  await expect(page.locator('#source-iana-example-domains')).toHaveAttribute(
    'href',
    'https://www.iana.org/domains/reserved',
  );
});

test('all Phase 3 public routes render', async ({ page }) => {
  const approvalRequired = new Set([
    '/methodology',
    '/editorial-policy',
    '/corrections',
    '/privacy',
    '/terms',
    '/disclaimer',
  ]);
  const observedTitles = new Set<string>();

  for (const [route, heading] of publicRoutes) {
    const response = await page.goto(route);
    expect(response?.ok(), `${route} should respond successfully`).toBeTruthy();
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
    const title = await page.title();
    expect(observedTitles.has(title), `${route} should have a unique title`).toBe(false);
    observedTitles.add(title);
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content', '');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /https?:\/\//);
    await expect(page.locator('meta[property="og:title"]')).not.toHaveAttribute('content', '');
    expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain(
      'BreadcrumbList',
    );
    if (approvalRequired.has(route)) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex,follow',
      );
      await expect(
        page.getByText('Draft · stakeholder approval required', { exact: true }),
      ).toBeVisible();
    } else {
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    }
  }
});

test('responsive navigation fits representative viewport widths', async ({ page }) => {
  await page.goto('/');

  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const desktopNavigation = page.getByRole('navigation', { name: 'Primary navigation' });
    const mobileMenu = page.locator('details > summary');
    if (width >= 768) {
      await expect(desktopNavigation).toBeVisible();
      await expect(mobileMenu).toBeHidden();
    } else {
      await expect(desktopNavigation).toBeHidden();
      await expect(mobileMenu).toBeVisible();
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `page should not overflow horizontally at ${width}px`,
    ).toBe(true);
  }
});

test('mobile navigation opens and moves focus using the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 844 });
  await page.goto('/');

  const menu = page.locator('details');
  const summary = menu.locator('summary');
  const skipLink = page.getByRole('link', { name: 'Skip to content' });
  const homeLink = page.getByRole('link', { name: 'Silent Ledger home' });

  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(homeLink).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(summary).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('open', '');
  await page.keyboard.press('Tab');
  await expect(
    menu
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'BRIEFING' }),
  ).toBeFocused();
  await expect(
    menu
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'INTELLIGENCE' }),
  ).toHaveAttribute('href', '/intelligence');
});

test('all rendered internal links resolve', async ({ page }) => {
  for (const [route] of [['/', 'The Briefing'], ...publicRoutes]) {
    const pageResponse = await page.goto(route);
    expect(pageResponse?.ok(), `${route} should render before checking links`).toBeTruthy();

    const hrefs = await page.locator('a[href^="/"]').evaluateAll((anchors) =>
      Array.from(
        new Set(
          anchors
            .map((anchor) => anchor.getAttribute('href'))
            .filter((href): href is string => href !== null)
            .map((href) => href.split(/[?#]/, 1)[0] ?? '/'),
        ),
      ),
    );

    for (const href of hrefs) {
      const response = await page.request.get(new URL(href, page.url()).href);
      expect(response.ok(), `${route} links to unavailable route ${href}`).toBeTruthy();
    }
  }
});

test('unknown routes render the custom 404 page', async ({ page }) => {
  const response = await page.goto('/does-not-exist');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Signal not found' })).toBeVisible();
});

test('search is static, filterable, and excludes unpublished content', async ({ page }) => {
  await page.goto('/search');
  await expect(page.getByRole('heading', { name: 'Search the Ledger' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  await page.getByLabel('Keywords').fill('draft');
  await expect(page.locator('[data-search-count]')).toHaveText('0 published results');
  await expect(page.getByText('Phase 4 Draft Exclusion Fixture', { exact: false })).toHaveCount(0);
  await page.getByLabel('Category').selectOption('Global Economy & Trade');
  await page.getByLabel('Content type').selectOption('data-insight');
  await expect(page.locator('[data-search-count]')).toHaveText('0 published results');
});

test('analytics consent appears on direct entry to public sections', async ({ browser }) => {
  for (const route of ['/', '/intelligence/__citation-render-test', '/categories', '/vault']) {
    const page = await browser.newPage();
    await page.goto(new URL(route, 'http://127.0.0.1:4321').href);
    await expect(page.locator('[data-analytics-banner]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Allow Analytics' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reject Analytics' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy#privacy-preferences',
    );
    await expect(page.getByRole('link', { name: 'Privacy Preferences' })).toHaveAttribute(
      'href',
      '/privacy#privacy-preferences',
    );
    await page.close();
  }
});
test('newsletter and analytics remain disabled until approval', async ({ page }) => {
  await page.goto('/newsletter');
  await expect(page.getByRole('button', { name: 'Subscription unavailable' })).toBeDisabled();
  await expect(page.locator('[data-newsletter-form]')).toHaveAttribute(
    'data-provider-status',
    'disabled',
  );

  await page.goto('/privacy');
  await expect(page.getByText('Measurement is disabled')).toBeVisible();
  await page
    .locator('[data-analytics-banner]')
    .getByRole('button', { name: 'Reject Analytics' })
    .click();
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  await page
    .locator('#privacy-preferences')
    .getByRole('button', { name: 'Allow Analytics' })
    .click();
  await expect(page.getByText(/Preference saved locally/)).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('silent-ledger-ga4-consent-v1'))).toBe(
    'accepted',
  );
  await expect(
    page.locator('script[src*="googletagmanager"], script[src*="google-analytics"]'),
  ).toHaveCount(0);
});

test('RSS and robots preserve distribution safeguards', async ({ page }) => {
  const rss = await page.request.get('/rss.xml');
  expect(rss.ok()).toBe(true);
  expect(rss.headers()['content-type']).toContain('application/rss+xml');
  expect(await rss.text()).not.toContain('phase4-draft-fixture');

  const robots = await page.request.get('/robots.txt');
  const robotsText = await robots.text();
  expect(robotsText).toContain('Disallow: /search');
  expect(robotsText).toContain('Disallow: /design-system');
});

import { expect, test } from '@playwright/test';
import dataVault from '../../public/data/data-vault.json' with { type: 'json' };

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
  await expect(
    page.getByRole('heading', { name: 'U.S. Treasury marketable debt average rate' }),
  ).toBeVisible();
  await expect(page.getByText(/periodic snapshot/).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Global intelligence map' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Economic intelligence' })).toBeVisible();
  await expect(page.locator('[data-unavailable-indicator]')).toHaveCount(2);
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

test('homepage intelligence dashboard stacks without overflow in both themes at target widths', async ({
  page,
}) => {
  await page.goto('/');
  for (const theme of ['dark', 'light']) {
    const currentTheme = await page.locator('html').getAttribute('data-theme');
    if (currentTheme !== theme) await page.locator('[data-theme-toggle]').first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    const indiaRegion = page.locator('.map-country[data-country-name="India"]');
    const kashmirRegions = page.locator('[data-kashmir-india-region]');
    const unselectedCountry = page.locator('.map-country[data-country-name="Canada"]');
    await expect(kashmirRegions).toHaveCount(7);
    await expect(indiaRegion).not.toHaveClass(/is-selected/);
    await expect(kashmirRegions.first()).not.toHaveClass(/is-selected/);
    await expect(page.getByText(/Kashmir and related areas shown as part of India/)).toHaveCount(0);
    await expect(page.getByText(/Map data: Natural Earth/)).toBeVisible();
    const indiaFill = await indiaRegion.evaluate((element) => getComputedStyle(element).fill);
    const kashmirFills = await kashmirRegions.evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).fill),
    );
    const unselectedFill = await unselectedCountry.evaluate(
      (element) => getComputedStyle(element).fill,
    );
    expect(indiaFill).toBe(unselectedFill);
    expect(kashmirFills.every((fill) => fill === unselectedFill)).toBe(true);
    await page.locator('[data-map-select]').selectOption('IND');
    await expect(indiaRegion).toHaveClass(/is-selected/);
    await expect(kashmirRegions.first()).toHaveClass(/is-selected/);
    const selectedIndiaFill = await indiaRegion.evaluate(
      (element) => getComputedStyle(element).fill,
    );
    expect(selectedIndiaFill).not.toBe(unselectedFill);
    await page.locator('[data-map-select]').selectOption('');
    await expect(indiaRegion).not.toHaveClass(/is-selected/);
    const resetIndiaFill = await indiaRegion.evaluate((element) => getComputedStyle(element).fill);
    expect(resetIndiaFill).toBe(unselectedFill);
    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${theme} theme should fit ${width}px`,
      ).toBe(true);
      const columns = await page
        .locator('[data-category-grid]')
        .evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length);
      expect(columns).toBe(width >= 1280 ? 4 : width >= 640 ? 2 : 1);
      await expect(page.locator('[data-world-map]')).toBeVisible();
    }
  }
});

test('illustrative category photography is local, lazy loaded and attributed', async ({ page }) => {
  await page.goto('/');
  const photos = page.locator('article img[src^="/images/categories/"]');
  await expect(photos).toHaveCount(4);
  for (const image of await photos.all()) {
    await expect(image).toHaveAttribute('loading', 'lazy');
    await expect(image).toHaveAttribute('alt', /.+/);
  }
  await expect(page.getByText(/Illustrative image · not evidence/)).toHaveCount(4);
  await expect(page.locator('article a[href^="https://unsplash.com/photos/"]')).toHaveCount(4);
});

test('map selection is keyboard accessible and shows only approved country provenance', async ({
  page,
}) => {
  const externalMapRequests: string[] = [];
  page.on('request', (request) => {
    if (/mapbox|google\.com\/maps|arcgis|openstreetmap\.org\/api/i.test(request.url()))
      externalMapRequests.push(request.url());
  });
  await page.goto('/');
  const country = page.getByRole('button', { name: 'Select India' });
  await country.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-map-select]')).toHaveValue('IND');
  const kashmirRegion = page.getByRole('button', {
    name: 'Kashmir region mapped to India: Azad Kashmir',
  });
  await kashmirRegion.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-map-select]')).toHaveValue('IND');
  await expect(page.locator('[data-map-detail]')).toContainText('India consumer price inflation');
  await expect(page.locator('[data-map-detail]')).toContainText('World Bank');
  await expect(page.locator('[data-map-detail]')).toContainText(
    'No approved country-specific research',
  );
  await page.locator('[data-map-select]').selectOption('USA');
  await expect(page.locator('[data-map-detail]')).toContainText(
    'U.S. Treasury marketable debt average rate',
  );
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect(page.locator('[data-world-map]')).toHaveAttribute(
    'viewBox',
    '110.76923076923077 55.38461538461539 738.4615384615385 369.2307692307692',
  );
  const mapBounds = await page.locator('[data-world-map]').boundingBox();
  expect(mapBounds).not.toBeNull();
  await page.mouse.move(mapBounds!.x + 220, mapBounds!.y + 160);
  await page.mouse.down();
  await page.mouse.move(mapBounds!.x + 150, mapBounds!.y + 160);
  await page.mouse.up();
  const pannedViewBox = await page.locator('[data-world-map]').getAttribute('viewBox');
  expect(pannedViewBox).not.toBe(
    '110.76923076923077 55.38461538461539 738.4615384615385 369.2307692307692',
  );
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('[data-world-map]')).toHaveAttribute('viewBox', '0 0 960 480');
  await expect(page.locator('[data-map-select]')).toHaveValue('');
  expect(externalMapRequests).toEqual([]);
});

test('economic charts expose actual observations and period filters without substitute data', async ({
  page,
}) => {
  await page.goto('/');
  const charts = page.locator('[data-economic-chart]');
  await expect(charts).toHaveCount(2);
  await expect(charts.nth(0)).toHaveAttribute('data-chart-kind', 'line');
  await expect(charts.nth(1)).toHaveAttribute('data-chart-kind', 'bar');
  await expect(charts.nth(0).locator('[data-chart-svg]')).toBeVisible();
  await expect(charts.nth(0).getByRole('table')).toHaveCount(0);
  for (const indicator of dataVault.indicators.filter((item) => item.status === 'available')) {
    const matchingChart = page.locator(`[data-economic-chart]`).filter({ hasText: indicator.name });
    const chartValues = await matchingChart
      .locator('[data-chart-series]:not([display="none"]) [data-value]')
      .evaluateAll((marks) => marks.map((mark) => Number(mark.getAttribute('data-value'))));
    expect(chartValues).toEqual(indicator.observations.map(({ value }) => value));
  }
  const selector = charts
    .nth(0)
    .getByLabel('History period for U.S. Treasury marketable debt average rate');
  await selector.selectOption({ label: 'Last 10 observations' });
  const selectedSeries = charts.nth(0).locator('[data-chart-series]:not([display="none"])');
  await expect(selectedSeries).toHaveAttribute('data-window', '10');
  await expect(selectedSeries.locator('circle')).toHaveCount(10);
  const selectedLabels = await selectedSeries.locator('[data-period-label]').allTextContents();
  const selectedRange = selectedLabels.map((label) => label.trim());
  const expectedIndicator = dataVault.indicators.find(
    (item) => item.name === 'U.S. Treasury marketable debt average rate',
  )!;
  expect(selectedRange).toEqual([
    expectedIndicator.observations.at(-10)?.period,
    expectedIndicator.observations.at(-1)?.period,
  ]);
  const selectedPoints = await selectedSeries.locator('circle').evaluateAll((points) =>
    points.map((point) => ({
      x: Number(point.getAttribute('cx')),
      y: Number(point.getAttribute('cy')),
      value: Number(point.getAttribute('data-value')),
    })),
  );
  const visibleObservations = expectedIndicator.observations.slice(-10);
  const lineDomainMin = Number(await selectedSeries.getAttribute('data-domain-min'));
  const lineDomainMax = Number(await selectedSeries.getAttribute('data-domain-max'));
  const lineTicks = await selectedSeries.locator('[data-axis-tick]').evaluateAll((ticks) =>
    ticks.map((tick) => ({
      value: Number(tick.getAttribute('data-axis-value')),
      y: Number(tick.querySelector('line')?.getAttribute('y1')),
      label: tick.querySelector('text')?.textContent?.trim(),
    })),
  );
  expect(lineTicks.length).toBeGreaterThanOrEqual(4);
  expect(lineTicks[0]?.value).toBeCloseTo(lineDomainMin, 10);
  expect(lineTicks.at(-1)?.value).toBeCloseTo(lineDomainMax, 10);
  expect(lineTicks.every(({ label }) => label?.endsWith('%'))).toBe(true);
  expect(
    visibleObservations.every(({ value }) => value >= lineDomainMin && value <= lineDomainMax),
  ).toBe(true);
  expect(selectedPoints).toHaveLength(visibleObservations.length);
  selectedPoints.forEach(({ x, y, value }, index) => {
    const observation = visibleObservations[index]!;
    expect(value).toBe(observation.value);
    expect(x).toBeCloseTo(62 + (index / (visibleObservations.length - 1)) * (720 - 62 - 24), 4);
    expect(y).toBeCloseTo(
      228 - ((observation.value - lineDomainMin) / (lineDomainMax - lineDomainMin)) * 210,
      4,
    );
  });
  await expect(charts.nth(0).locator('[data-chart-period-range]')).toHaveText(
    `${selectedRange[0]} to ${selectedRange[1]}`,
  );
  await expect(charts.nth(0).locator('[data-chart-svg]')).toHaveAttribute(
    'aria-label',
    new RegExp(`vertical scale in %.*${selectedRange[0]} through ${selectedRange[1]}`),
  );
  const expectedObservations = expectedIndicator.observations.slice(-10);
  expect(
    await selectedSeries
      .locator('circle')
      .evaluateAll((marks) => marks.map((mark) => Number(mark.getAttribute('data-value')))),
  ).toEqual(expectedObservations.map(({ value }) => value));
  const barSeries = charts.nth(1).locator('[data-chart-series]').first();
  const barGeometry = await barSeries.locator('rect').evaluateAll((bars) =>
    bars.map((bar) => ({
      y: Number(bar.getAttribute('y')),
      height: Number(bar.getAttribute('height')),
      value: Number(bar.getAttribute('data-value')),
      baseline: Number(
        bar
          .closest('g')
          ?.querySelector('[data-axis-tick][data-axis-value="0"] line')
          ?.getAttribute('y1'),
      ),
    })),
  );
  const barIndicator = dataVault.indicators.find(
    (item) => item.name === 'India consumer price inflation',
  )!;
  expect(barGeometry).toHaveLength(barIndicator.observations.length);
  expect(barGeometry.map(({ value }) => value)).toEqual(
    barIndicator.observations.map(({ value }) => value),
  );
  const barDomainMin = Number(await barSeries.getAttribute('data-domain-min'));
  const barDomainMax = Number(await barSeries.getAttribute('data-domain-max'));
  const barTicks = await barSeries.locator('[data-axis-tick]').evaluateAll((ticks) =>
    ticks.map((tick) => ({
      value: Number(tick.getAttribute('data-axis-value')),
      label: tick.querySelector('text')?.textContent?.trim(),
    })),
  );
  expect(barTicks.length).toBeGreaterThanOrEqual(4);
  expect(barTicks.some(({ value }) => value === 0)).toBe(true);
  expect(barTicks.every(({ label }) => label?.endsWith('%'))).toBe(true);
  expect(barTicks[0]?.value).toBe(barDomainMin);
  expect(barTicks.at(-1)?.value).toBe(barDomainMax);
  const yRange = 228 - 18;
  const expectedBaseline = 228 - ((0 - barDomainMin) / (barDomainMax - barDomainMin)) * yRange;
  expect(barGeometry.every(({ baseline }) => Math.abs(baseline - expectedBaseline) < 0.01)).toBe(
    true,
  );
  barGeometry.forEach(({ height }, index) => {
    const observedValue = barIndicator.observations[index]!.value;
    const geometry = barGeometry[index]!;
    const expectedY =
      228 - ((observedValue - barDomainMin) / (barDomainMax - barDomainMin)) * yRange;
    expect(geometry.value).toBe(observedValue);
    expect(height).toBeCloseTo(
      (Math.abs(observedValue) / (barDomainMax - barDomainMin)) * yRange,
      1,
    );
    expect(geometry.y).toBeCloseTo(Math.min(expectedY, expectedBaseline), 1);
  });
  await expect(
    page.locator('[data-unavailable-indicator="global-food-price-index"]'),
  ).toContainText('not displayed as a value');
  await expect(page.locator('[data-unavailable-indicator="baltic-dry-index"]')).toBeVisible();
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

test('research page follows the shared shell and responsive layout in both themes', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('silent-ledger-theme', 'dark');
    localStorage.setItem('silent-ledger-ga4-consent-v1', 'accepted');
  });
  await page.goto('/research');
  await expect(page.getByRole('heading', { name: 'Research Dossiers', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Published dossiers', level: 2 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Publication standard', level: 2 })).toBeVisible();

  const emptyLayout = page.locator('[data-research-empty-layout]');
  const themeSurfaces: string[] = [];
  for (const theme of ['dark', 'light']) {
    if ((await page.locator('html').getAttribute('data-theme')) !== theme) {
      await page.locator('[data-theme-toggle]').first().click();
    }
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    themeSurfaces.push(
      await emptyLayout
        .locator('[role="status"]')
        .evaluate((element) => getComputedStyle(element).backgroundColor),
    );

    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const metrics = await page.evaluate(() => {
        const header = document.querySelector('[data-research-header]')!.getBoundingClientRect();
        const library = document.querySelector('[data-research-library]')!.getBoundingClientRect();
        const layout = document.querySelector('[data-research-empty-layout]');
        return {
          documentWidth: document.documentElement.scrollWidth,
          headerLeft: header.left,
          libraryLeft: library.left,
          columns: layout ? getComputedStyle(layout).gridTemplateColumns.split(' ').length : 0,
        };
      });
      expect(metrics.documentWidth).toBe(width);
      expect(metrics.headerLeft).toBe(metrics.libraryLeft);
      if (await emptyLayout.count()) {
        expect(metrics.columns).toBe(width >= 1024 ? 2 : 1);
      }
    }
  }
  expect(themeSurfaces[0]).not.toBe(themeSurfaces[1]);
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

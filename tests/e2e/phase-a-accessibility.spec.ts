import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import dataVault from '../../public/data/data-vault.json' with { type: 'json' };

const routes = [
  '/',
  '/about/',
  '/archive/',
  '/categories/',
  '/categories/geopolitics-strategy/',
  '/categories/global-economy-trade/',
  '/categories/india-south-asia/',
  '/categories/technology-strategic-resources/',
  '/contact/',
  '/intelligence/',
  '/newsletter/',
  '/research/',
  '/signals/',
  '/vault/',
  '/corrections/',
  '/disclaimer/',
  '/editorial-policy/',
  '/methodology/',
  '/privacy/',
  '/terms/',
  '/design-system/',
  '/search/',
  ...dataVault.indicators.map((indicator) => `/vault/${indicator.slug}/`),
];

for (const theme of ['dark', 'light']) {
  test(`axe WCAG accessibility audit: all public routes (${theme})`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.addInitScript((initialTheme) => {
      localStorage.setItem('silent-ledger-theme', initialTheme);
      localStorage.setItem('silent-ledger-analytics-consent', 'denied');
    }, theme);

    const routeResults: Array<{ route: string; violations: unknown[] }> = [];
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `${route} should be publicly available`).toBe(200);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .analyze();
      routeResults.push({
        route,
        violations: results.violations.map(({ id, impact, help, nodes }) => ({
          id,
          impact,
          help,
          nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
        })),
      });
      expect(results.violations, `${theme} ${route} axe violations`).toEqual([]);
    }

    const artifactDir = testInfo.outputPath('phase-a-accessibility');
    await mkdir(artifactDir, { recursive: true });
    await testInfo.attach(`axe-${theme}.json`, {
      body: JSON.stringify(
        { theme, viewport: 375, routeCount: routes.length, routeResults },
        null,
        2,
      ),
      contentType: 'application/json',
    });
  });
}

test('homepage audit screenshots at supported viewport widths and both themes', async ({
  page,
}, testInfo) => {
  const artifactDir = testInfo.outputPath('phase-a-screenshots');
  await mkdir(artifactDir, { recursive: true });

  for (const theme of ['dark', 'light']) {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto('/');
    await page.evaluate((initialTheme) => {
      localStorage.setItem('silent-ledger-theme', initialTheme);
      localStorage.setItem('silent-ledger-ga4-consent-v1', 'denied');
    }, theme);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await expect(page.locator('[data-world-map]')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      await page.screenshot({
        path: `${artifactDir}/homepage-${theme}-${width}.png`,
        fullPage: true,
      });
    }
  }
});

test('keyboard-only navigation reaches map, charts, theme and consent controls', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();

  const countrySelect = page.locator('[data-map-select]');
  await countrySelect.focus();
  await countrySelect.selectOption('IND');
  await expect(page.locator('[data-map-detail]')).toContainText('India consumer price inflation');

  const historyFilter = page.getByLabel(
    'History period for U.S. Treasury marketable debt average rate',
  );
  await historyFilter.focus();
  await historyFilter.selectOption({ label: 'Last 10 observations' });
  await expect(
    page.locator('[data-economic-chart]').first().locator('[data-chart-series]:visible'),
  ).toHaveAttribute('data-window', '10');

  const consent = page.locator('[data-analytics-banner]');
  if (await consent.isVisible()) {
    const reject = consent.getByRole('button', { name: 'Reject Analytics' });
    await reject.focus();
    await expect(reject).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(consent).toBeHidden();
  }
});

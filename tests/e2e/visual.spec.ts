import { expect, test } from '@playwright/test';

const routes = [
  ['/', 'briefing'],
  ['/intelligence', 'intelligence'],
  ['/vault', 'vault'],
  ['/search', 'search'],
  ['/newsletter', 'newsletter'],
] as const;
const themes = ['dark', 'light'] as const;
const widths = [375, 768, 1024, 1440] as const;

test.beforeEach(async ({ page }) => {
  await page.route('https://fonts.googleapis.com/**', (route) => route.abort());
  await page.route('https://fonts.gstatic.com/**', (route) => route.abort());
});

for (const [route, name] of routes) {
  for (const theme of themes) {
    for (const width of widths) {
      test(`${name} ${theme} ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.addInitScript((selectedTheme) => {
          localStorage.setItem('silent-ledger-theme', selectedTheme);
        }, theme);
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(250);
        await expect(page).toHaveScreenshot(`${name}-${theme}-${width}.png`, {
          fullPage: true,
          animations: 'disabled',
          caret: 'hide',
          maxDiffPixelRatio: 0.01,
        });
      });
    }
  }
}

test('theme preference is keyboard accessible and persistent', async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('silent-ledger-theme'))
      localStorage.setItem('silent-ledger-theme', 'dark');
  });
  await page.goto('/');
  const toggle = page.locator('[data-theme-toggle]').first();
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

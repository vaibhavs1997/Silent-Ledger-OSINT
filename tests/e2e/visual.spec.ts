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
  await page.route('https://**/*', (route) => route.abort());
});

test('approved local fonts load for all used weights without external requests', async ({
  page,
}) => {
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== 'http://127.0.0.1:4321')
      externalRequests.push(request.url());
  });

  await page.goto('/');
  const loaded = await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load('400 16px Merriweather'),
      document.fonts.load('700 16px Merriweather'),
      document.fonts.load('400 16px "JetBrains Mono"'),
      document.fonts.load('700 16px "JetBrains Mono"'),
    ]);
    await document.fonts.ready;
    return {
      merriweather400: document.fonts.check('400 16px Merriweather'),
      merriweather700: document.fonts.check('700 16px Merriweather'),
      jetbrains400: document.fonts.check('400 16px "JetBrains Mono"'),
      jetbrains700: document.fonts.check('700 16px "JetBrains Mono"'),
      faces: [...document.fonts].map(({ family, weight, status }) => ({ family, weight, status })),
    };
  });

  expect(loaded.merriweather400).toBe(true);
  expect(loaded.merriweather700).toBe(true);
  expect(loaded.jetbrains400).toBe(true);
  expect(loaded.jetbrains700).toBe(true);
  expect(loaded.faces.filter(({ status }) => status === 'loaded')).toHaveLength(4);
  expect(externalRequests).toEqual([]);
});

for (const [route, name] of routes) {
  for (const theme of themes) {
    for (const width of widths) {
      test(`${name} ${theme} ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.addInitScript((selectedTheme) => {
          localStorage.setItem('silent-ledger-theme', selectedTheme);
        }, theme);
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(
          () =>
            new Promise<void>((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
            ),
        );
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

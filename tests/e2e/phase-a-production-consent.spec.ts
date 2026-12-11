import { expect, test } from '@playwright/test';

const analyticsHost = /googletagmanager\.com|google-analytics\.com/i;

test('production analytics remains inactive while GA4 is on hold', async ({ page }) => {
  const analyticsRequests: string[] = [];
  page.on('request', (request) => {
    if (analyticsHost.test(request.url())) analyticsRequests.push(request.url());
  });
  // Block provider requests as an additional safeguard during the production check.
  await page.route(analyticsHost, (route) => route.abort());
  await page.goto('https://www.silentledger.co.in/');

  const consentKey = 'silent-ledger-ga4-consent-v1';
  const activeConsentKey = 'silent-ledger-ga4-active-consent-v1';
  const banner = page.locator('[data-analytics-banner]');
  await expect(banner).toBeVisible();
  await expect(banner).toHaveAttribute('data-analytics-active', 'false');
  expect(analyticsRequests).toEqual([]);
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBeNull();
  expect(await page.evaluate((key) => localStorage.getItem(key), activeConsentKey)).toBeNull();
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);

  await banner.getByRole('button', { name: 'Allow Analytics' }).click();
  await expect(banner).toBeHidden();
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('accepted');
  expect(await page.evaluate((key) => localStorage.getItem(key), activeConsentKey)).toBeNull();
  expect(analyticsRequests).toEqual([]);
  expect(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count()).toBe(0);

  await page.goto('https://www.silentledger.co.in/privacy#privacy-preferences');
  await expect(page.getByText('Measurement is disabled')).toBeVisible();
  await page
    .locator('#privacy-preferences')
    .getByRole('button', { name: 'Reject Analytics' })
    .click();
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('denied');
  expect(await page.evaluate((key) => localStorage.getItem(key), activeConsentKey)).toBeNull();
  expect(analyticsRequests).toEqual([]);
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);

  await page.goto('https://www.silentledger.co.in/');
  await expect(banner).toBeHidden();
  expect(analyticsRequests).toEqual([]);
});

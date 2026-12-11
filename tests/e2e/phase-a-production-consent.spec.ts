import { expect, test } from '@playwright/test';

const analyticsHost = /googletagmanager\.com|google-analytics\.com/i;

test('production analytics is gated before consent and remains stopped after withdrawal', async ({
  page,
}) => {
  const analyticsRequests: string[] = [];
  page.on('request', (request) => {
    if (analyticsHost.test(request.url())) analyticsRequests.push(request.url());
  });
  // Verify the production behavior without transmitting analytics to the provider.
  await page.route(analyticsHost, (route) => route.abort());
  await page.goto('https://www.silentledger.co.in/');

  const consentKey = 'silent-ledger-ga4-consent-v1';
  const activeConsentKey = 'silent-ledger-ga4-active-consent-v1';
  await expect(page.locator('[data-analytics-banner]')).toBeVisible();
  expect(analyticsRequests).toEqual([]);
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBeNull();
  expect(await page.evaluate((key) => localStorage.getItem(key), activeConsentKey)).toBeNull();
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);

  await page
    .locator('[data-analytics-banner]')
    .getByRole('button', { name: 'Reject Analytics' })
    .click();
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('denied');
  expect(analyticsRequests).toEqual([]);
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);

  await page.goto('https://www.silentledger.co.in/privacy#privacy-preferences');
  await page
    .locator('#privacy-preferences')
    .getByRole('button', { name: 'Allow Analytics' })
    .click();
  await expect.poll(() => analyticsRequests.length).toBeGreaterThan(0);
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('accepted');
  expect(await page.evaluate((key) => localStorage.getItem(key), activeConsentKey)).toBe('true');
  expect(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count()).toBe(1);

  await page
    .locator('#privacy-preferences')
    .getByRole('button', { name: 'Reject Analytics' })
    .click();
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('denied');
  await page.goto('https://www.silentledger.co.in/');
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  expect(analyticsRequests).toHaveLength(1);
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);
});

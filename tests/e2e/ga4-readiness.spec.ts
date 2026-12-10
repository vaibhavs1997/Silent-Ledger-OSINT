import { expect, test } from '@playwright/test';

const gaHosts = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com/;
const consentKey = 'silent-ledger-ga4-consent-v1';

test('the site-wide banner records a choice and stays dismissed across public pages', async ({
  browser,
  page,
}) => {
  test.skip(Boolean(process.env.GA4_READINESS), 'The activation-gate run has its own checks.');

  const googleRequests: string[] = [];
  page.on('request', (request) => {
    if (gaHosts.test(request.url())) googleRequests.push(request.url());
  });
  let documentNavigations = 0;
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) documentNavigations += 1;
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const navigationsOnEntry = documentNavigations;
  const banner = page.locator('[data-analytics-banner]');
  await expect(banner).toBeVisible();
  const allow = banner.getByRole('button', { name: 'Allow Analytics' });
  const reject = banner.getByRole('button', { name: 'Reject Analytics' });
  await expect(allow).toBeVisible();
  await expect(reject).toBeVisible();
  const dimensions = await Promise.all([allow.boundingBox(), reject.boundingBox()]);
  expect(dimensions[0]?.height).toBe(dimensions[1]?.height);
  expect(dimensions[0]?.width).toBe(dimensions[1]?.width);
  const bannerBox = await banner.boundingBox();
  expect(bannerBox).not.toBeNull();
  expect(bannerBox!.y + bannerBox!.height).toBeGreaterThanOrEqual(899);

  await reject.click();
  await expect(banner).toBeHidden();
  expect(documentNavigations).toBe(navigationsOnEntry);
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('denied');
  await page.goto('/intelligence');
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  expect(googleRequests).toEqual([]);
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);
  const storageState = await page.context().storageState();
  const returningContext = await browser.newContext({ storageState });
  const returningPage = await returningContext.newPage();
  await returningPage.goto('http://127.0.0.1:4321/vault');
  await expect(returningPage.locator('[data-analytics-banner]')).toBeHidden();
  await returningContext.close();
});

test('legacy consent cannot suppress the banner or activate analytics', async ({
  browser,
  page,
}) => {
  test.skip(Boolean(process.env.GA4_READINESS), 'The activation-gate run has its own checks.');
  const googleRequests: string[] = [];
  page.on('request', (request) => {
    if (gaHosts.test(request.url())) googleRequests.push(request.url());
  });
  await page.addInitScript(() => {
    if (sessionStorage.getItem('silent-ledger-test-consent-seeded') === 'true') return;
    localStorage.setItem('silent-ledger-analytics-consent', 'accepted');
    localStorage.setItem('silent-ledger-ga4-consent-v1', 'unknown');
    sessionStorage.setItem('silent-ledger-test-consent-seeded', 'true');
  });
  let documentNavigations = 0;
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) documentNavigations += 1;
  });
  await page.goto('/privacy?email=should-not-send@example.com');
  const navigationsOnEntry = documentNavigations;
  const banner = page.locator('[data-analytics-banner]');
  await expect(banner).toBeVisible();
  const allow = banner.getByRole('button', { name: 'Allow Analytics' });
  await allow.focus();
  await expect(allow).toBeFocused();
  await page.keyboard.press('Space');
  await expect(banner).toBeHidden();
  expect(documentNavigations).toBe(navigationsOnEntry);
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('accepted');
  await page.goto('/');
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  expect(googleRequests).toEqual([]);
  const storageState = await page.context().storageState();
  const returningContext = await browser.newContext({ storageState });
  const returningPage = await returningContext.newPage();
  await returningPage.goto('http://127.0.0.1:4321/vault');
  await expect(returningPage.locator('[data-analytics-banner]')).toBeHidden();
  await returningContext.close();
});

test('activation gate waits for versioned consent and stops after withdrawal', async ({ page }) => {
  test.skip(!process.env.GA4_READINESS, 'Run with the isolated GA4 readiness config.');

  const googleRequests: string[] = [];
  page.on('request', (request) => {
    if (gaHosts.test(request.url())) googleRequests.push(request.url());
  });
  await page.route(/^https:\/\/www\.googletagmanager\.com\/gtag\/js\?/, (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }),
  );
  let documentNavigations = 0;
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) documentNavigations += 1;
  });
  await page.addInitScript(() => {
    if (sessionStorage.getItem('silent-ledger-test-consent-seeded') === 'true') return;
    localStorage.setItem('silent-ledger-analytics-consent', 'accepted');
    localStorage.setItem('silent-ledger-ga4-consent-v1', 'accepted');
    sessionStorage.setItem('silent-ledger-test-consent-seeded', 'true');
  });

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const navigationsOnEntry = documentNavigations;
  await expect(page.locator('[data-analytics-banner]')).toBeVisible();
  expect(googleRequests).toEqual([]);
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('accepted');
  expect(
    await page.evaluate(() => localStorage.getItem('silent-ledger-ga4-active-consent-v1')),
  ).toBeNull();
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);

  await page
    .locator('[data-analytics-banner]')
    .getByRole('button', { name: 'Reject Analytics' })
    .click();
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  expect(documentNavigations).toBe(navigationsOnEntry);
  await page.goto('/privacy');
  expect(googleRequests).toEqual([]);

  const privacyNavigations = documentNavigations;
  await page
    .locator('#privacy-preferences')
    .getByRole('button', { name: 'Allow Analytics' })
    .click();
  await expect.poll(() => googleRequests.length).toBe(1);
  expect(documentNavigations).toBe(privacyNavigations);
  expect(googleRequests[0]).toContain('G-TEST12345');
  expect(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count()).toBe(1);
  const commands = await page.evaluate(() =>
    (window as typeof window & { dataLayer: IArguments[] }).dataLayer.map((args) => [
      args[0],
      args[1],
    ]),
  );
  expect(commands).toContainEqual(['consent', 'default']);
  expect(commands).toContainEqual(['consent', 'update']);
  expect(commands).toContainEqual(['event', 'page_view']);
  const pageView = await page.evaluate(() => {
    const layer = (window as typeof window & { dataLayer: IArguments[] }).dataLayer;
    const event = layer.find((args) => args[0] === 'event' && args[1] === 'page_view');
    return event?.[2] as { page_location: string; page_referrer: string } | undefined;
  });
  const currentUrl = new URL(page.url());
  expect(pageView).toMatchObject({
    page_location: currentUrl.origin + currentUrl.pathname,
    page_referrer: '',
  });

  await page.evaluate(() => {
    document.cookie = '_ga=readiness-test; Path=/';
  });
  await page
    .locator('#privacy-preferences')
    .getByRole('button', { name: 'Reject Analytics' })
    .click();
  await expect(page.getByText('Analytics rejected or withdrawn.')).toBeVisible();
  expect(await page.evaluate((key) => localStorage.getItem(key), consentKey)).toBe('denied');
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);
  await page.goto('/');
  await expect(page.locator('[data-analytics-banner]')).toBeHidden();
  expect(googleRequests).toHaveLength(1);
});

import { expect, test } from '@playwright/test';

test('the default site remains free of Google Analytics after a legacy allow choice', async ({
  page,
}) => {
  test.skip(Boolean(process.env.GA4_READINESS), 'The activation-gate run has its own checks.');

  const googleRequests: string[] = [];
  page.on('request', (request) => {
    if (/googletagmanager\.com|google-analytics\.com|analytics\.google\.com/.test(request.url())) {
      googleRequests.push(request.url());
    }
  });
  await page.goto('/privacy?email=should-not-send@example.com');
  await page.getByRole('button', { name: 'Allow analytics' }).click();
  await page.goto('/');
  expect(googleRequests).toEqual([]);
  expect(await page.context().cookies()).not.toContainEqual(
    expect.objectContaining({ name: expect.stringMatching(/^_ga(?:_|$)/) }),
  );
});

test('activation gate waits for new consent and stops after withdrawal', async ({ page }) => {
  test.skip(!process.env.GA4_READINESS, 'Run with the isolated GA4 readiness config.');

  const googleRequests: string[] = [];
  page.on('request', (request) => {
    if (/googletagmanager\.com|google-analytics\.com|analytics\.google\.com/.test(request.url())) {
      googleRequests.push(request.url());
    }
  });
  await page.route(/^https:\/\/www\.googletagmanager\.com\/gtag\/js\?/, (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }),
  );
  await page.addInitScript(() =>
    localStorage.setItem('silent-ledger-analytics-consent', 'accepted'),
  );

  await page.goto('/privacy');
  expect(googleRequests).toEqual([]);
  expect(
    await page.evaluate(() => localStorage.getItem('silent-ledger-ga4-consent-v1')),
  ).toBeNull();
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);

  await page.getByRole('button', { name: 'Reject or withdraw analytics' }).click();
  await page.goto('/');
  expect(googleRequests).toEqual([]);

  await page.goto('/privacy?email=should-not-send@example.com');
  await page.getByRole('button', { name: 'Allow analytics' }).click();
  await expect.poll(() => googleRequests.length).toBe(1);
  expect(googleRequests[0]).toContain('G-TEST12345');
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
  await page.getByRole('button', { name: 'Reject or withdraw analytics' }).click();
  await expect(page.getByText('Analytics rejected or withdrawn.')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('silent-ledger-ga4-consent-v1'))).toBe(
    'denied',
  );
  expect(
    (await page.context().cookies()).filter((cookie) => /^_ga(?:_|$)/.test(cookie.name)),
  ).toEqual([]);
  await page.goto('/');
  expect(googleRequests).toHaveLength(1);
});

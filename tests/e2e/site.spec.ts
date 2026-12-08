import { expect, test } from '@playwright/test';

test('briefing homepage preserves the public experience', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/The Briefing/);
  await expect(page.getByRole('heading', { name: 'The Briefing' })).toBeVisible();
  await expect(page.getByRole('link', { name: /The New Geography/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'VAULT' })).toHaveAttribute('href', '/vault');
});

test('existing public routes remain available', async ({ page }) => {
  for (const route of ['/vault', '/about', '/briefs/supply-chain-fragmentation.md']) {
    const response = await page.goto(route);
    expect(response?.ok(), `${route} should respond successfully`).toBeTruthy();
  }
});

test('unknown routes render the custom 404 page', async ({ page }) => {
  const response = await page.goto('/does-not-exist');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Signal not found' })).toBeVisible();
});

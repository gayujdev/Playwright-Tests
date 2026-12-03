import { test, expect } from '@playwright/test';

const baseUrl = 'https://parabank.parasoft.com/parabank';

test('logout returns user to login and blocks protected overview', async ({ page }) => {
  await page.goto(`${baseUrl}/index.htm`);
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
  await page.getByRole('link', { name: 'Log Out' }).click();

  await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
  await expect(page.locator('input[name="username"]')).toBeVisible();

  await page.goto(`${baseUrl}/overview.htm`);
  await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toHaveCount(0);
});

import { test, expect } from '@playwright/test';

const baseUrl = 'https://parabank.parasoft.com/parabank';

test('valid login shows account overview', async ({ page }) => {
  await page.goto(`${baseUrl}/index.htm`);

  await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

  await expect(page).toHaveURL(/\/overview\.htm/);
  await expect(page.getByText('Welcome John Smith', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Account Services' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Account' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Balance*' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Available Amount' })).toBeVisible();
});

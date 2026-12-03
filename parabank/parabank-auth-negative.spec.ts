import { test, expect } from '@playwright/test';

const baseUrl = 'https://parabank.parasoft.com/parabank';

test.beforeEach(async ({ page }) => {
  await page.goto(`${baseUrl}/index.htm`);
});

test('invalid credentials keep user logged out', async ({ page }) => {
  await page.locator('input[name="username"]').fill('invalid-user');
  await page.locator('input[name="password"]').fill('invalid-password');
  await page.getByRole('button', { name: 'Log In' }).click();

  await expect(page.locator('.error')).toContainText(/error|credentials|username|password/i);
  await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Accounts Overview' })).toHaveCount(0);
});

test('blank credentials show validation error', async ({ page }) => {
  await page.getByRole('button', { name: 'Log In' }).click();

  await expect(page.locator('.error')).toContainText(/username|password|please/i);
  await expect(page).not.toHaveURL(/\/overview\.htm/);
});

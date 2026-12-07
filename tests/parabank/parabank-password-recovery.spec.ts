import { test, expect } from '@playwright/test';

const baseUrl = 'https://parabank.parasoft.com/parabank';

test('blank customer lookup is rejected', async ({ page }) => {
  await page.goto(`${baseUrl}/index.htm`);
  await page.getByRole('link', { name: 'Forgot login info?' }).click();

  await expect(page.getByRole('heading', { name: 'Customer Lookup' })).toBeVisible();
  await page.getByRole('button', { name: 'Find My Login Info' }).click();

  await expect(page).toHaveURL(/\/lookup\.htm/);
  await expect(page.getByText('First name is required.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Customer Lookup' })).toBeVisible();
});

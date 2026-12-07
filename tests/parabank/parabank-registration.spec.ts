import { test, expect } from '@playwright/test';

const baseUrl = 'https://parabank.parasoft.com/parabank';

test.beforeEach(async ({ page }) => {
  await page.goto(`${baseUrl}/index.htm`);
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.getByRole('heading', { name: 'Signing up is easy!' })).toBeVisible();
});

test('blank registration fields are rejected', async ({ page }) => {
  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page.getByText('First name is required.')).toBeVisible();
  await expect(page).toHaveURL(/\/register\.htm/);
});

test('password confirmation mismatch is rejected', async ({ page }) => {
  const username = `playwright_${Date.now()}`;
  await page.locator('input[id="customer.firstName"]').fill('Test');
  await page.locator('input[id="customer.lastName"]').fill('Customer');
  await page.locator('input[id="customer.address.street"]').fill('1 Test Street');
  await page.locator('input[id="customer.address.city"]').fill('Test City');
  await page.locator('input[id="customer.address.state"]').fill('CA');
  await page.locator('input[id="customer.address.zipCode"]').fill('90210');
  await page.locator('input[id="customer.phoneNumber"]').fill('5555555555');
  await page.locator('input[id="customer.ssn"]').fill('123456789');
  await page.locator('input[id="customer.username"]').fill(username);
  await page.locator('input[id="customer.password"]').fill('Password123!');
  await page.locator('input[id="repeatedPassword"]').fill('Password456!');
  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page.getByText('Passwords did not match.', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/register\.htm/);
  await expect(page.getByText(/Welcome .*!/)).toHaveCount(0);
});

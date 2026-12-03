// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl } from '../helpers';

test.describe('Authentication and session', () => {
  test('Login rejects missing and invalid credentials', async ({ page }) => {
    await page.goto(baseUrl);

    // 1. On the login page, select Login without entering either field.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('alert')).toContainText('Username is required');
    await expect(page).toHaveURL(baseUrl + '/');

    // 2. Enter an unknown username and an incorrect password, then select Login.
    await page.getByPlaceholder('Username').fill('unknown_user');
    await page.getByPlaceholder('Password').fill('incorrect_password');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('alert')).toContainText('do not match any user');
    await expect(page).toHaveURL(baseUrl + '/');
    await expect(page.locator('.inventory_item')).toHaveCount(0);
  });
});

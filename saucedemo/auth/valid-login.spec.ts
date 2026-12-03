// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, signIn } from '../helpers';

test.describe('Authentication and session', () => {
  test('Standard user can sign in', async ({ page }) => {
    // 1. Open https://www.saucedemo.com in a fresh browser context.
    await page.goto(baseUrl);
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter standard_user and secret_sauce, then select Login.
    await signIn(page);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });
});

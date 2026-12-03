// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl } from '../helpers';

test.describe('Authentication and session', () => {
  test('Locked-out account cannot sign in', async ({ page }) => {
    await page.goto(baseUrl);

    // 1. On a fresh login page, enter locked_out_user and secret_sauce, then select Login.
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('alert')).toContainText('user has been locked out');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page).toHaveURL(baseUrl + '/');
  });
});

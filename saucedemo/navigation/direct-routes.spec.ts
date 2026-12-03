// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, signIn } from '../helpers';

test.describe('Navigation and application state', () => {
  test('Direct route access respects authentication and checkout state', async ({ page }) => {
    // 1. In a fresh logged-out context, navigate to protected shopping URLs.
    for (const route of [
      '/inventory.html',
      '/cart.html',
      '/inventory-item.html?id=4',
      '/checkout-step-one.html',
    ]) {
      await page.goto(`${baseUrl}${route}`);
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
      await expect(page.locator('.inventory_item')).toHaveCount(0);
    }

    // 2. While authenticated, open an invalid product and an incomplete checkout route.
    await signIn(page);
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.goto(`${baseUrl}/inventory-item.html?id=999`);
    await expect(page).not.toHaveURL(/checkout-complete\.html$/);
    await page.goto(`${baseUrl}/checkout-step-two.html`);
    await expect(page).not.toHaveURL(/checkout-complete\.html$/);
    expect(pageErrors).toEqual([]);
  });
});

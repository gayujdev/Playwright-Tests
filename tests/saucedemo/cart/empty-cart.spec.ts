// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openCart, signIn } from '../helpers';

test.describe('Cart and checkout', () => {
  test('Empty cart supports continued shopping', async ({ page }) => {
    await signIn(page);

    // 1. Open the cart with no products selected.
    await openCart(page);
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    // 2. Select Continue Shopping.
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});

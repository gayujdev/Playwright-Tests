// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, openCart, signIn } from '../helpers';

test.describe('Cart and checkout', () => {
  test('Cart reflects selected products and removals', async ({ page }) => {
    await signIn(page);

    // 1. Add multiple different products, open the cart, and inspect each row.
    const names = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    for (const name of names) {
      await addProduct(page, name);
    }
    await openCart(page);
    await expect(page.locator('.cart_item')).toHaveCount(names.length);
    for (const name of names) {
      const row = page.locator('.cart_item').filter({ hasText: name });
      await expect(row).toHaveCount(1);
      await expect(row.locator('.cart_quantity')).toHaveText('1');
      await expect(row.locator('.inventory_item_price')).toHaveText(/^\$\d+\.\d{2}$/);
      await expect(row.getByRole('button', { name: 'Remove' })).toBeVisible();
    }
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    // 2. Remove one item from the cart.
    await page.locator('.cart_item').filter({ hasText: names[0] }).getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.getByText(names[1], { exact: true })).toBeVisible();
    await expect(page.getByText(names[0], { exact: true })).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});

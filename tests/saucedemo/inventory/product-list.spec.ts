// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers';

test.describe('Inventory and product browsing', () => {
  test('Inventory displays all expected products and prices', async ({ page }) => {
    // 1. Sign in as standard_user and inspect the inventory page.
    await signIn(page);
    const products = page.locator('.inventory_item');
    await expect(products).toHaveCount(6);

    for (const product of await products.all()) {
      await expect(product.locator('img')).toBeVisible();
      await expect(product.locator('.inventory_item_name')).toBeVisible();
      await expect(product.locator('.inventory_item_desc')).not.toBeEmpty();
      await expect(product.locator('.inventory_item_price')).toHaveText(/^\$\d+\.\d{2}$/);
      await expect(product.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
  });
});

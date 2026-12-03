// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, signIn } from '../helpers';

test.describe('Inventory and product browsing', () => {
  test('Add and remove products from inventory and details', async ({ page }) => {
    await signIn(page);

    // 1. Add one product from inventory and another from a product detail page.
    await addProduct(page, 'Sauce Labs Backpack');
    const backpack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await expect(backpack.getByRole('button', { name: 'Remove' })).toBeVisible();
    await page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' }).last().click();
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await page.locator('[data-test="add-to-cart"]').click();
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    // 2. Remove one item from the inventory and the other from its detail page.
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.getByRole('button', { name: 'Back to products' }).click();
    await backpack.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    await expect(backpack.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  });
});

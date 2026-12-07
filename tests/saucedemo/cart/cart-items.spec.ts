
import { test, expect } from '@playwright/test';
import { signIn, addProduct } from '../helpers';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping cart', () => {
  test('Add multiple products and remove one from cart', async ({ page }) => {
    const cartPage = new CartPage(page);

    await signIn(page);

    const names = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    // Add products
    for (const name of names) {
      await addProduct(page, name);
    }

    // Open cart
    await cartPage.open();

    await expect(cartPage.cartItems).toHaveCount(names.length);

    // Verify each cart item
    for (const name of names) {
      const row = cartPage.item(name);

      await expect(row).toHaveCount(1);
      await expect(row.locator('.cart_quantity')).toHaveText('1');
      await expect(row.locator('.inventory_item_price'))
        .toHaveText(/^\$\d+\.\d{2}$/);
      await expect(row.getByRole('button', { name: 'Remove' }))
        .toBeVisible();
    }

    await expect(cartPage.cartBadge).toHaveText('2');

    // Remove Backpack
    await cartPage.removeProduct(names[0]);

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(page.getByText(names[1], { exact: true })).toBeVisible();
    await expect(page.getByText(names[0], { exact: true })).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveText('1');
  });
});

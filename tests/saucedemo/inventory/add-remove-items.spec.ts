
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory and product browsing', () => {
  test('Add and remove products from inventory and details', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await signIn(page);

    // Add backpack from inventory
    await inventoryPage.addProduct('Sauce Labs Backpack');

    await expect(
      inventoryPage.productCard('Sauce Labs Backpack')
        .getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    // Open Bike Light details
    await inventoryPage.openProductDetails('Sauce Labs Bike Light');

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);

    // Add Bike Light from details
    await inventoryPage.addProductFromDetails();

    await expect(
      page.getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Remove Bike Light from details
    await inventoryPage.removeProductFromDetails();

    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Return to inventory and remove Backpack
    await inventoryPage.backToProducts();

    await inventoryPage.removeProduct('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await expect(
      inventoryPage.productCard('Sauce Labs Backpack')
        .getByRole('button', { name: 'Add to cart' })
    ).toBeVisible();
  });
});

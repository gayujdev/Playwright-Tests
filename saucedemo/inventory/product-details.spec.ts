// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers';

test.describe('Inventory and product browsing', () => {
  test('Product details match the selected inventory product', async ({ page }) => {
    await signIn(page);

    // 1. Open a product using its name and repeat using its image.
    const productName = 'Sauce Labs Backpack';
    await page.getByRole('button', { name: `View details for ${productName}` }).last().click();
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await expect(page.getByText(productName, { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await expect(page.getByRole('img', { name: productName })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    // 2. Select Back to products and open the same product using its image.
    await page.getByRole('button', { name: 'Back to products' }).click();
    await page.getByRole('button', { name: `View details for ${productName}` }).first().click();
    await expect(page.getByText(productName, { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});

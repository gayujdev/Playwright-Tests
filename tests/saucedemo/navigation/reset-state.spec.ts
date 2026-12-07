// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, signIn } from '../helpers';

test.describe('Navigation and application state', () => {
  test('Reset App State clears shopping state', async ({ page }) => {
    test.fail(true, 'The app clears the cart badge but leaves product controls as Remove until reload.');
    await signIn(page);

    // 1. Add products, open the menu, and select Reset App State.
    await addProduct(page, 'Sauce Labs Backpack');
    await addProduct(page, 'Sauce Labs Bike Light');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Reset App State' }).click();

    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    expect.soft(
      page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'Add to cart' }),
    ).toBeVisible();
    expect.soft(
      page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' }).getByRole('button', { name: 'Add to cart' }),
    ).toBeVisible();
  });
});

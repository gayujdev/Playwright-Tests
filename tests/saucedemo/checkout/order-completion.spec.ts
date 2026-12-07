// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, beginCheckout, enterCustomerInformation, signIn } from '../helpers';

test.describe('Cart and checkout', () => {
  test('Customer can complete checkout and return to shopping', async ({ page }) => {
    await signIn(page);
    await addProduct(page, 'Sauce Labs Backpack');
    await beginCheckout(page);
    await enterCustomerInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();

    // 1. Select Finish on the overview.
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByText('Checkout: Complete!', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Generate PDF order' })).toBeVisible();

    // 2. Select Back Home.
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});

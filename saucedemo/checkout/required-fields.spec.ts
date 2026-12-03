// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, beginCheckout, signIn } from '../helpers';

test.describe('Cart and checkout', () => {
  test('Checkout requires each customer information field', async ({ page }) => {
    await signIn(page);
    await addProduct(page, 'Sauce Labs Backpack');
    await beginCheckout(page);

    // 1. Continue with all checkout fields empty.
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('alert')).toContainText('First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // 2. Enter First Name only, then First Name and Last Name, and continue each time.
    await page.getByPlaceholder('First Name').fill('Taylor');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('alert')).toContainText('Last Name is required');
    await page.getByPlaceholder('Last Name').fill('Tester');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('alert')).toContainText('Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
  });
});

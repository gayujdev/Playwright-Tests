// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, beginCheckout, enterCustomerInformation, signIn } from '../helpers';

test.describe('Cart and checkout', () => {
  test('Checkout review calculates item total, tax, and total', async ({ page }) => {
    await signIn(page);

    // 1. Add products with different prices, enter customer information, and continue.
    await addProduct(page, 'Sauce Labs Backpack');
    await addProduct(page, 'Sauce Labs Onesie');
    await beginCheckout(page);
    await enterCustomerInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await expect(page.getByText('SauceCard #31337')).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!')).toBeVisible();

    const itemTotalText = await page.locator('[data-test="subtotal-label"]').textContent();
    const taxText = await page.locator('[data-test="tax-label"]').textContent();
    const totalText = await page.locator('[data-test="total-label"]').textContent();
    const itemTotal = Number(itemTotalText?.match(/\$([\d.]+)/)?.[1]);
    const tax = Number(taxText?.match(/\$([\d.]+)/)?.[1]);
    const total = Number(totalText?.match(/\$([\d.]+)/)?.[1]);
    expect(itemTotal).toBeCloseTo(37.98, 2);
    expect(tax).toBeCloseTo(3.04, 2);
    expect(total).toBeCloseTo(itemTotal + tax, 2);

    // 2. Select Cancel from the overview.
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toHaveCount(0);
  });
});

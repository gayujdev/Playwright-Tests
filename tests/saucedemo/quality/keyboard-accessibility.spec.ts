// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl } from '../helpers';

test.describe('Responsive and accessibility', () => {
  test('Primary controls are keyboard accessible and announced', async ({ page }) => {
    test.fail(true, 'The cart anchor has role=button but does not activate with Enter.');
    await page.goto(baseUrl);

    // 1. Use Tab and keyboard input to complete login and exercise shopping controls.
    await page.keyboard.press('Tab');
    const username = page.getByRole('textbox', { name: 'Username' });
    await expect(username).toBeFocused();
    await page.keyboard.type('standard_user');
    await page.keyboard.press('Tab');
    const password = page.getByRole('textbox', { name: 'Password' });
    await expect(password).toBeFocused();
    await page.keyboard.type('secret_sauce');
    await page.keyboard.press('Tab');
    const login = page.getByRole('button', { name: 'Login' });
    await expect(login).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/inventory\.html$/);

    const sort = page.getByLabel('Sort products');
    await sort.focus();
    await expect(sort).toBeFocused();
    await sort.press('p');
    await expect(sort).toHaveValue('lohi');
    await sort.press('p');
    await expect(sort).toHaveValue('hilo');

    const add = page.getByRole('button', { name: 'Add to cart' }).first();
    await add.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    const cart = page.locator('[data-test="shopping-cart-link"]');
    await cart.press('Enter');
    await expect.soft(page).toHaveURL(/\/cart\.html$/);
    if (!page.url().endsWith('/cart.html')) {
      await cart.click();
    }
    await expect(page).toHaveURL(/\/cart\.html$/);
    const checkout = page.getByRole('button', { name: 'Checkout' });
    await checkout.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();

    const continueButton = page.getByRole('button', { name: 'Continue' });
    await continueButton.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('alert')).toContainText('First Name is required');
  });
});

// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { addProduct, baseUrl, beginCheckout, enterCustomerInformation, signIn } from '../helpers';

test.describe('Responsive and accessibility', () => {
  test('Core shopping flows work at desktop and mobile viewports', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(baseUrl);
    await expect(page.getByPlaceholder('Username')).toBeVisible();

    // 1. At desktop and mobile sizes, visit the main shopping and checkout pages.
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page);

    const assertNoHorizontalOverflow = async () => {
      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
    };

    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await assertNoHorizontalOverflow();

    await page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).first().click();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await assertNoHorizontalOverflow();
    await page.getByRole('button', { name: 'Back to products' }).click();

    await addProduct(page, 'Sauce Labs Backpack');
    await beginCheckout(page);
    await expect(page.getByPlaceholder('First Name')).toBeVisible();
    await assertNoHorizontalOverflow();
    await enterCustomerInformation(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await assertNoHorizontalOverflow();
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await assertNoHorizontalOverflow();
  });
});

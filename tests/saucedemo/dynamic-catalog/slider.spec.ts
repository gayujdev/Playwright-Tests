// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openDynamicCatalog, signIn } from '../helpers';

test.describe('Dynamic Catalog', () => {
  test('Slider selection displays the matching product', async ({ page }) => {
    await signIn(page);
    await openDynamicCatalog(page, 'Slider');
    await expect(page.getByText('Dynamic Catalog - Slider', { exact: true })).toBeVisible();

    // 1. Select each Show product control and verify the displayed product.
    const products = [
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ];
    for (const name of products) {
      await page.getByRole('button', { name: `Show ${name}` }).click();
      await expect(page.getByRole('img', { name })).toBeVisible();
      await expect(page.getByText(name, { exact: true })).toBeVisible();
    }
  });
});

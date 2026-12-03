// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openDynamicCatalog, signIn } from '../helpers';

test.describe('Dynamic Catalog', () => {
  test('Lazy-load catalog eventually displays all products', async ({ page }) => {
    await signIn(page);

    // 1. Open Lazy Load and scroll through the catalog to trigger additional loading.
    await openDynamicCatalog(page, 'Lazy Load');
    await expect(page.getByText('Dynamic Catalog - Lazy Load', { exact: true })).toBeVisible();
    const images = page.locator('img[alt]');
    const initialImageCount = await images.count();
    for (let batch = 0; batch < 4 && (await images.count()) <= initialImageCount; batch += 1) {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1_500);
    }
    expect(await images.count()).toBeGreaterThan(initialImageCount);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  });
});

// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openDynamicCatalog, signIn } from '../helpers';

test.describe('Dynamic Catalog', () => {
  test('Spinner catalog resolves from loading state', async ({ page }) => {
    await signIn(page);

    // 1. Open Spinner and wait for its loading status to resolve.
    await openDynamicCatalog(page, 'Spinner');
    await expect(page.getByText('Dynamic Catalog - Spinner', { exact: true })).toBeVisible();
    await expect(page.getByRole('status', { name: 'Loading' })).toBeHidden({ timeout: 30_000 });
    for (const name of [
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]) {
      await expect(page.getByText(name, { exact: true })).toBeVisible();
    }
  });
});

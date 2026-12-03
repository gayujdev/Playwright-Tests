// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openDynamicCatalog, signIn } from '../helpers';

test.describe('Navigation and application state', () => {
  test('Navigation menu routes to supported destinations', async ({ page }) => {
    await signIn(page);

    // 1. Open and close the menu; select All Items and each Dynamic Catalog entry.
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await page.getByRole('button', { name: 'Close Menu' }).click();
    await expect(page.getByRole('button', { name: 'Logout' })).toHaveCount(0);

    await openDynamicCatalog(page, 'Lazy Load');
    await expect(page).toHaveURL(/dynamic-catalog-lazy-load\.html$/);
    await openDynamicCatalog(page, 'Spinner');
    await expect(page).toHaveURL(/dynamic-catalog-spinner\.html$/);
    await openDynamicCatalog(page, 'Slider');
    await expect(page).toHaveURL(/dynamic-catalog-slider\.html$/);

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'All Items' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);

    // 2. Inspect About and footer social destinations without leaving the application.
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('link', { name: 'About' })).toHaveAttribute('href', 'https://saucelabs.com/');
    await expect(page.getByRole('link', { name: 'X' })).toHaveAttribute('href', 'https://x.com/saucelabs');
    await expect(page.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      'https://www.facebook.com/saucelabs',
    );
    await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/company/sauce-labs/',
    );
  });
});

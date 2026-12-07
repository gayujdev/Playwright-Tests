// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { completeOrder } from '../helpers';

test.describe('Cart and checkout', () => {
  test('Order confirmation exposes the PDF action', async ({ page }) => {
    await completeOrder(page);

    // 1. Select Generate PDF order.
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Generate PDF order' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});

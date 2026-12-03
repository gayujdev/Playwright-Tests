// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl } from '../helpers';

test.describe('Authentication and session', () => {
  test('Demo account variants remain usable or surface their expected behavior', async ({ browser }) => {
    test.setTimeout(180_000);

    // 1. In isolated fresh contexts, sign in with the documented demo accounts.
    for (const username of [
      'standard_user',
      'problem_user',
      'error_user',
      'visual_user',
      'performance_glitch_user',
    ]) {
      const context = await browser.newContext();
      try {
        const page = await context.newPage();
        await page.goto(baseUrl);
        await page.getByPlaceholder('Username').fill(username);
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page).toHaveURL(/\/inventory\.html$/, { timeout: 30_000 });
        await expect(page.locator('.inventory_item')).toHaveCount(6, { timeout: 60_000 });
      } finally {
        await context.close();
      }
    }
  });
});

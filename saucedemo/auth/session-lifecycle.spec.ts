// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, signIn } from '../helpers';

test.describe('Authentication and session', () => {
  test('Logout ends the authenticated session', async ({ page }) => {
    // 1. Sign in as standard_user, open the navigation menu, and select Logout.
    await signIn(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(baseUrl + '/');

    // 2. Use browser Back or navigate directly to /inventory.html.
    await page.goto(`${baseUrl}/inventory.html`);
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(0);
  });
});

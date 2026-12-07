// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, signIn } from './parabank-helpers';

test('find transactions by ID and handle an unknown transaction', async ({ page }) => {
  // 1. Log in and open Find Transactions.
  await signIn(page);
  await page.goto(`${baseUrl}/findtrans.htm`);
  await expect(page.locator('#accountId')).toBeVisible();
  await expect(page.locator('#transactionId')).toBeVisible();
  await expect(page.locator('#transactionDate')).toBeVisible();
  await expect(page.locator('#fromDate')).toBeVisible();
  await expect(page.locator('#toDate')).toBeVisible();
  await expect(page.locator('#amount')).toBeVisible();

  // 2. Search the selected account for a deliberately unknown transaction ID.
  await page.locator('#transactionId').fill('999999999');
  await page.locator('#findById').click();
  await expect(page.locator('#resultContainer')).toBeVisible();
  await expect(page.locator('#resultContainer table tbody tr')).toHaveCount(0);
});

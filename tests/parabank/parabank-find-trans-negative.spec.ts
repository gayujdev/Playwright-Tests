// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, signIn } from './parabank-helpers';

test('transaction searches handle dates, ranges, amounts, and malformed input', async ({ page }) => {
  await signIn(page);
  await page.goto(`${baseUrl}/findtrans.htm`);

  // 1. Search by a valid date in MM-DD-YYYY format.
  const today = new Date();
  const date = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}-${today.getFullYear()}`;
  await page.locator('#transactionDate').fill(date);
  await page.locator('#findByDate').click();
  await expect(page.locator('#resultContainer')).toBeVisible();

  // 2. Search a valid date range and a valid amount.
  await page.goto(`${baseUrl}/findtrans.htm`);
  await page.locator('#fromDate').fill(date);
  await page.locator('#toDate').fill(date);
  await page.locator('#findByDateRange').click();
  await expect(page.locator('#resultContainer')).toBeVisible();
  await page.goto(`${baseUrl}/findtrans.htm`);
  await page.locator('#amount').fill('1.00');
  await page.locator('#findByAmount').click();
  await expect(page.locator('#resultContainer')).toBeVisible();

  // 3. Malformed dates and non-numeric amounts must not return invalid transactions.
  await page.goto(`${baseUrl}/findtrans.htm`);
  await page.locator('#transactionDate').fill('13-40-2020');
  await page.locator('#findByDate').click();
  await expect(page.locator('#resultContainer table tbody tr')).toHaveCount(0);
  await page.goto(`${baseUrl}/findtrans.htm`);
  await page.locator('#amount').fill('not-a-number');
  await page.locator('#findByAmount').click();
  await expect(page.locator('#resultContainer table tbody tr')).toHaveCount(0);
});

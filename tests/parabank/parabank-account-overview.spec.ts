// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { readAccounts, signIn } from './parabank-helpers';

test('account overview and account details show account activity', async ({ page }) => {
  // 1. Log in and verify the Accounts Overview and each account row.
  await signIn(page);
  await expect(page.getByRole('columnheader', { name: 'Account' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Balance*' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Available Amount' })).toBeVisible();
  const accounts = await readAccounts(page);
  expect(accounts.length).toBeGreaterThan(0);
  for (const account of accounts) {
    expect(account.id).toMatch(/^\d+$/);
    expect(Number.isFinite(account.balance)).toBe(true);
    expect(Number.isFinite(account.available)).toBe(true);
  }
  await expect(page.getByText('Total', { exact: false })).toBeVisible();

  // 2. Open one account number and inspect account details and activity.
  await page.getByRole('link', { name: /^\d+$/ }).first().click();
  await expect(page).toHaveURL(/\/activity\.htm\?id=\d+/);
  await expect(page.getByRole('heading', { name: 'Account Details' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Account Activity' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Date' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Transaction' })).toBeVisible();
});

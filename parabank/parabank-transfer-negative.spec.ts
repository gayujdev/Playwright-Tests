// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, readAccounts, signIn } from './parabank-helpers';

test('invalid transfers are rejected without changing balances', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account with two accounts.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);

  // 1. Open Transfer Funds and verify two distinct accounts are available.
  const before = await readAccounts(page);
  const source = before[0];
  const destination = before.find((account) => account.id !== source?.id);
  test.skip(!source || !destination, 'Requires two disposable accounts for negative transfer checks.');
  if (!source || !destination) return;

  // 2. Submit blank, zero, negative, non-numeric, and excessive amounts.
  for (const amount of ['', '0', '-1', 'not-a-number', '999999999.00']) {
    await page.goto(`${baseUrl}/transfer.htm`);
    await page.locator('#fromAccountId').selectOption(source.id);
    await page.locator('#toAccountId').selectOption(destination.id);
    await page.locator('#amount').fill(amount);
    await page.getByRole('button', { name: 'Transfer' }).click();
    await expect(page.getByRole('heading', { name: /Transfer Complete/i })).toHaveCount(0);
    await expect(page.locator('.error')).toBeVisible();
  }

  // 3. Verify that no balances changed and no successful transfer was recorded.
  const after = await readAccounts(page);
  expect(after).toEqual(before);
});

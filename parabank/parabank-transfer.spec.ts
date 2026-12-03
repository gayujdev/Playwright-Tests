// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, readAccounts, signIn } from './parabank-helpers';

test('transfer funds between two disposable test accounts', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account with two accounts.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);

  // 1. Open Transfer Funds and verify the amount and account controls.
  const before = await readAccounts(page);
  const source = before.find((account) => account.available >= 5);
  const destination = before.find((account) => account.id !== source?.id);
  test.skip(!source || !destination, 'Requires two disposable accounts and at least $5 available.');
  if (!source || !destination) return;

  await page.goto(`${baseUrl}/transfer.htm`);
  await expect(page.locator('#amount')).toBeVisible();
  await expect(page.locator('#fromAccountId')).toBeVisible();
  await expect(page.locator('#toAccountId')).toBeVisible();

  // 2. Transfer a small amount and verify confirmation and balances.
  await page.locator('#amount').fill('5.00');
  await page.locator('#fromAccountId').selectOption(source.id);
  await page.locator('#toAccountId').selectOption(destination.id);
  await page.getByRole('button', { name: 'Transfer' }).click();
  await expect(page.getByRole('heading', { name: /Transfer Complete/i })).toBeVisible();
  await expect(page.getByText('$5.00')).toBeVisible();

  const after = await readAccounts(page);
  expect(after.find((account) => account.id === source.id)?.balance).toBeCloseTo(source.balance - 5, 2);
  expect(after.find((account) => account.id === destination.id)?.balance).toBeCloseTo(destination.balance + 5, 2);
  expect(after.reduce((sum, account) => sum + account.balance, 0)).toBeCloseTo(
    before.reduce((sum, account) => sum + account.balance, 0),
    2,
  );
});

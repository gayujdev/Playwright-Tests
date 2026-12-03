// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, readAccounts, signIn } from './parabank-helpers';

test('open a checking account using a funded disposable test account', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account with at least $100 available.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);

  // 1. Open New Account and verify account type and funding options.
  const before = await readAccounts(page);
  const source = before.find((account) => account.available >= 100);
  test.skip(!source, 'The disposable source account must have at least $100 available.');
  if (!source) return;

  await page.goto(`${baseUrl}/openaccount.htm`);
  await expect(page.getByRole('heading', { name: 'Open New Account' })).toBeVisible();
  await expect(page.locator('#type option', { hasText: 'CHECKING' })).toHaveCount(1);
  await expect(page.locator('#type option', { hasText: 'SAVINGS' })).toHaveCount(1);
  expect(await page.locator('#fromAccountId option').count()).toBeGreaterThan(0);

  // 2. Select CHECKING and the funded source account, then open the account.
  await page.locator('#type').selectOption({ label: 'CHECKING' });
  await page.locator('#fromAccountId').selectOption(source.id);
  await page.getByRole('button', { name: 'Open New Account' }).click();
  await expect(page.getByRole('heading', { name: 'Account Opened!' })).toBeVisible();
  const newAccountId = (await page.locator('#newAccountId').innerText()).trim();
  expect(newAccountId).toMatch(/^\d+$/);

  // 3. Compare source and new-account balances in Accounts Overview.
  const after = await readAccounts(page);
  expect(after).toHaveLength(before.length + 1);
  expect(after.find((account) => account.id === source.id)?.balance).toBeCloseTo(source.balance - 100, 2);
  expect(after.find((account) => account.id === newAccountId)?.balance).toBeCloseTo(100, 2);
});

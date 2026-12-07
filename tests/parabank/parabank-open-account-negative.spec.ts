// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, readAccounts, signIn } from './parabank-helpers';

test('opening an account is rejected when the source has insufficient funds', async ({ page }) => {
  const credentials = disposableCredentials('PARABANK_LOW_BALANCE_USERNAME');
  test.skip(!credentials, 'Requires an isolated low-balance ParaBank test account.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);

  // 1. Open New Account and verify the form is displayed.
  const before = await readAccounts(page);
  const source = before.find((account) => account.available < 100);
  test.skip(!source, 'The isolated account must include a source with less than $100 available.');
  if (!source) return;
  await page.goto(`${baseUrl}/openaccount.htm`);
  await expect(page.getByRole('heading', { name: 'Open New Account' })).toBeVisible();

  // 2. Attempt to open an account from the insufficient-funds source.
  await page.locator('#type').selectOption({ label: 'CHECKING' });
  await page.locator('#fromAccountId').selectOption(source.id);
  await page.getByRole('button', { name: 'Open New Account' }).click();
  await expect(page.locator('.error')).toContainText(/insufficient|fund|error/i);

  // 3. Verify that no account or balance changed.
  const after = await readAccounts(page);
  expect(after).toEqual(before);
});

// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, readAccounts, signIn } from './parabank-helpers';

test('bill payment rejects mismatched account numbers', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);

  // 1. Open Bill Pay and enter valid payee details.
  const before = await readAccounts(page);
  const source = before[0];
  test.skip(!source, 'The disposable account must have a source account.');
  if (!source) return;
  await page.goto(`${baseUrl}/billpay.htm`);
  const payment = {
    'payee.name': 'Playwright Test Payee',
    'payee.address.street': '1 Test Street',
    'payee.address.city': 'Test City',
    'payee.address.state': 'CA',
    'payee.address.zipCode': '90210',
    'payee.phoneNumber': '5555550100',
    'payee.accountNumber': 'TEST-ACCOUNT-1001',
    verifyAccount: 'MISMATCHED-ACCOUNT-2002',
    amount: '1.00',
  };
  for (const [name, value] of Object.entries(payment)) {
    await page.locator(`input[name="${name}"]`).fill(value);
  }
  await page.locator('select[name="fromAccountId"]').selectOption(source.id);

  // 2. Submit with different Account # and Verify Account # values.
  await page.getByRole('button', { name: 'Send Payment' }).click();
  await expect(page.locator('.error')).toContainText(/account|match|verify/i);
  await expect(page.getByRole('heading', { name: /Bill Payment Complete/i })).toHaveCount(0);

  // 3. Verify the payment did not debit the source or create a transaction.
  expect(await readAccounts(page)).toEqual(before);
});

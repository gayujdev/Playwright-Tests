// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, readAccounts, signIn } from './parabank-helpers';

test('submit bill payment from a funded disposable test account', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account with a funded source account.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);

  // 1. Open Bill Pay and confirm the payee and payment controls.
  const before = await readAccounts(page);
  const source = before.find((account) => account.available >= 1);
  test.skip(!source, 'The disposable source account must have at least $1 available.');
  if (!source) return;
  await page.goto(`${baseUrl}/billpay.htm`);
  for (const name of [
    'payee.name',
    'payee.address.street',
    'payee.address.city',
    'payee.address.state',
    'payee.address.zipCode',
    'payee.phoneNumber',
    'payee.accountNumber',
    'verifyAccount',
    'amount',
  ]) {
    await expect(page.locator(`input[name="${name}"]`)).toBeVisible();
  }
  await expect(page.locator('select[name="fromAccountId"]')).toBeVisible();

  // 2. Submit a complete, small payment to a test payee.
  const payment = {
    'payee.name': 'Playwright Test Payee',
    'payee.address.street': '1 Test Street',
    'payee.address.city': 'Test City',
    'payee.address.state': 'CA',
    'payee.address.zipCode': '90210',
    'payee.phoneNumber': '5555550100',
    'payee.accountNumber': 'TEST-ACCOUNT-1001',
    verifyAccount: 'TEST-ACCOUNT-1001',
    amount: '1.00',
  };
  for (const [name, value] of Object.entries(payment)) {
    await page.locator(`input[name="${name}"]`).fill(value);
  }
  await page.locator('select[name="fromAccountId"]').selectOption(source.id);
  await page.getByRole('button', { name: 'Send Payment' }).click();
  await expect(page.getByRole('heading', { name: /Bill Payment Complete/i })).toBeVisible();
  await expect(page.getByText('Playwright Test Payee')).toBeVisible();
  await expect(page.getByText('$1.00')).toBeVisible();

  // 3. Verify the source balance changed and the payment is reflected in activity.
  const after = await readAccounts(page);
  expect(after.find((account) => account.id === source.id)?.balance).toBeCloseTo(source.balance - 1, 2);
  await page.goto(`${baseUrl}/activity.htm?id=${source.id}`);
  await expect(page.getByText(/Bill Payment/i)).toBeVisible();
});

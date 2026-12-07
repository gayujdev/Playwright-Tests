// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect, type Locator } from '@playwright/test';
import { baseUrl, disposableCredentials, signIn } from './parabank-helpers';

test('update and restore contact information for a disposable test account', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account so contact data can be safely restored.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);
  await page.goto(`${baseUrl}/updateprofile.htm`);

  // 1. Read the populated profile fields before making changes.
  const fields: Record<string, Locator> = {
    'customer.firstName': page.locator('#customer\\.firstName'),
    'customer.lastName': page.locator('#customer\\.lastName'),
    'customer.address.street': page.locator('#customer\\.address\\.street'),
    'customer.address.city': page.locator('#customer\\.address\\.city'),
    'customer.address.state': page.locator('#customer\\.address\\.state'),
    'customer.address.zipCode': page.locator('#customer\\.address\\.zipCode'),
    'customer.phoneNumber': page.locator('#customer\\.phoneNumber'),
  };
  const original: Record<string, string> = {};
  for (const [name, field] of Object.entries(fields)) {
    await expect(field).toBeVisible();
    original[name] = await field.inputValue();
  }
  const changed = {
    'customer.address.street': '2 Playwright Test Lane',
    'customer.address.city': 'Testville',
    'customer.address.state': 'CA',
    'customer.address.zipCode': '90001',
    'customer.phoneNumber': '5555550199',
  };

  try {
    // 2. Update only non-identity fields and verify the saved values.
    for (const [name, value] of Object.entries(changed)) {
      await fields[name].fill(value);
    }
    await page.getByRole('button', { name: 'Update Profile' }).click();
    await expect(page.getByText('Profile Updated', { exact: true })).toBeVisible();
    await page.goto(`${baseUrl}/updateprofile.htm`);
    for (const [name, value] of Object.entries(changed)) {
      await expect(fields[name]).toHaveValue(value);
    }
  } finally {
    // 3. Restore the original values on the disposable account.
    await page.goto(`${baseUrl}/updateprofile.htm`);
    for (const [name, value] of Object.entries(original)) {
      await fields[name].fill(value);
    }
    await page.getByRole('button', { name: 'Update Profile' }).click();
    await expect(page.getByText('Profile Updated', { exact: true })).toBeVisible();
  }
});

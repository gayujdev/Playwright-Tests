// spec: spec/parabank-basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { baseUrl, disposableCredentials, signIn } from './parabank-helpers';

test('profile update rejects blank required fields and preserves the profile', async ({ page }) => {
  const credentials = disposableCredentials();
  test.skip(!credentials, 'Requires a disposable ParaBank account for safe profile validation.');
  if (!credentials) return;
  await signIn(page, credentials.username, credentials.password);
  await page.goto(`${baseUrl}/updateprofile.htm`);

  // 1. Capture the original required fields and clear them.
  const firstName = page.locator('#customer\\.firstName');
  const street = page.locator('#customer\\.address\\.street');
  const originalFirstName = await firstName.inputValue();
  const originalStreet = await street.inputValue();
  await firstName.fill('');
  await street.fill('');

  try {
    // 2. Submit the incomplete profile and verify it is rejected.
    await page.getByRole('button', { name: 'Update Profile' }).click();
    await expect(page.locator('.error')).toBeVisible();

    // 3. Reopen the profile and verify the saved values did not change.
    await page.goto(`${baseUrl}/updateprofile.htm`);
    await expect(firstName).toHaveValue(originalFirstName);
    await expect(street).toHaveValue(originalStreet);
  } finally {
    // Restore in case the application accepted the incomplete update.
    await page.goto(`${baseUrl}/updateprofile.htm`);
    await firstName.fill(originalFirstName);
    await street.fill(originalStreet);
    await page.getByRole('button', { name: 'Update Profile' }).click();
    await expect(page.getByText('Profile Updated', { exact: true })).toBeVisible();
  }
});

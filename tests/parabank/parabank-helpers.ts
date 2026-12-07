import { expect, type Page } from '@playwright/test';

export const baseUrl = 'https://parabank.parasoft.com/parabank';

export async function signIn(page: Page, username = 'john', password = 'demo') {
  await page.goto(`${baseUrl}/index.htm`);
  await page.locator('input[name="username"]').fill(username);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
}

export async function readAccounts(page: Page) {
  await page.goto(`${baseUrl}/overview.htm`);
  await expect(page.locator('#accountTable')).toBeVisible();
  await expect(page.locator('#accountTable tbody tr a').first()).toBeVisible({ timeout: 15_000 });

  const rows = page.locator('#accountTable tbody tr');
  const accounts: Array<{ id: string; balance: number; available: number }> = [];
  for (const row of await rows.all()) {
    const cells = row.locator('td');
    if ((await cells.count()) < 3 || (await cells.nth(0).getByRole('link').count()) === 0) continue;
    const id = (await cells.nth(0).innerText()).trim();
    const balanceText = (await cells.nth(1).innerText()).replace(/[$,]/g, '');
    const availableText = (await cells.nth(2).innerText()).replace(/[$,]/g, '');
    accounts.push({ id, balance: Number(balanceText), available: Number(availableText) });
  }
  return accounts;
}

export function disposableCredentials(usernameVariable = 'PARABANK_TEST_USERNAME') {
  const passwordVariable = usernameVariable.replace(/_USERNAME$/, '_PASSWORD');
  const username = process.env[usernameVariable];
  const password = process.env[passwordVariable];
  return username && password ? { username, password } : null;
}

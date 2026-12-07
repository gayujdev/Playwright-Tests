import { expect, type Page } from '@playwright/test';

export const baseUrl = 'https://www.saucedemo.com';

export async function signIn(page: Page, username = 'standard_user', password = 'secret_sauce') {
  await page.goto(baseUrl);
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

export async function addProduct(page: Page, name: string) {
  const product = page.locator('.inventory_item').filter({ hasText: name }).first();
  await product.getByRole('button', { name: 'Add to cart' }).click();
}

export async function openCart(page: Page) {
  await page.locator('[data-test="shopping-cart-link"]').click();
}

export async function beginCheckout(page: Page) {
  await openCart(page);
  await page.getByRole('button', { name: 'Checkout' }).click();
}

export async function enterCustomerInformation(page: Page) {
  await page.getByPlaceholder('First Name').fill('Taylor');
  await page.getByPlaceholder('Last Name').fill('Tester');
  await page.getByPlaceholder('Zip/Postal Code').fill('10001');
}

export async function openDynamicCatalog(page: Page, destination: 'Lazy Load' | 'Spinner' | 'Slider') {
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Dynamic Catalog' }).click();
  await page.getByRole('button', { name: destination, exact: true }).click();
}

export async function completeOrder(page: Page) {
  await signIn(page);
  await addProduct(page, 'Sauce Labs Backpack');
  await beginCheckout(page);
  await enterCustomerInformation(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
}

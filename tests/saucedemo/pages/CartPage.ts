
import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async open() {
    await this.page.locator('.shopping_cart_link').click();
  }

  item(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  async removeProduct(productName: string) {
    await this.item(productName)
      .getByRole('button', { name: 'Remove' })
      .click();
  }
}

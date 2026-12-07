
import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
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


import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly cartBadge: Locator;

   constructor(page: Page) {
    super(page);
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  productCard(productName: string): Locator {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });
  }

  async addProduct(productName: string) {
    await this.productCard(productName)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async removeProduct(productName: string) {
    await this.productCard(productName)
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async openProductDetails(productName: string) {
    await this.page
      .getByRole('button', {
        name: `View details for ${productName}`,
      })
      .last()
      .click();
  }

  async addProductFromDetails() {
    await this.page.locator('[data-test="add-to-cart"]').click();
  }

  async removeProductFromDetails() {
    await this.page.getByRole('button', { name: 'Remove' }).click();
  }

  async backToProducts() {
    await this.page
      .getByRole('button', { name: 'Back to products' })
      .click();
  }
}

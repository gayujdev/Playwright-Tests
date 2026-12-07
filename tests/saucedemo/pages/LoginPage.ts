
import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
  super(page);

  this.usernameInput = page.getByRole('textbox', { name: 'Username' });
  this.passwordInput = page.getByRole('textbox', { name: 'Password' });
  this.loginButton = page.getByRole('button', { name: 'Login' });
}

  async navigate() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

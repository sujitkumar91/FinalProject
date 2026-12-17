import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.email = page.locator('#txt-email');
    this.password = page.locator('#txt-password');
    this.loginButton = page.getByRole('button', { name: /^login$/i });
    this.errorMessage = page.locator('#alert-container, .alert-danger, .invalid-feedback');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess(): Promise<void> {
    await expect(this.page).not.toHaveURL(/\/login$/);
    await expect(this.page.getByRole('link', { name: /account/i }).first()).toBeVisible();
  }

  async verifyLoginError(): Promise<void> {
    await expect(this.errorMessage.first()).toBeVisible();
  }
}

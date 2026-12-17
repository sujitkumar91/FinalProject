import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  readonly registerLink: Locator;
  readonly name: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly privacyPolicy: Locator;
  readonly continueButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.registerLink = page.getByRole('link', { name: /register/i }).first();
    this.name = page.locator('#txt-name');
    this.email = page.locator('#txt-email');
    this.password = page.locator('#txt-password');
    this.confirmPassword = page.locator('#txt-password-confirmation');
    this.privacyPolicy = page.locator('label[for="agree-terms-and-policy"]');
    this.continueButton = page.getByRole('button', { name: /^register$/i });
    this.successMessage = page.locator('body');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/register');
  }

  async register(data: {
    firstName: string; lastName: string; email: string; telephone: string;
    password: string; confirmPassword: string;
  }): Promise<void> {
    await this.name.fill(`${data.firstName} ${data.lastName}`.trim());
    await this.email.fill(data.email);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(data.confirmPassword);
    await this.privacyPolicy.click();
    await this.continueButton.click();
  }

  async verifyRegistrationSuccess(): Promise<void> {
    await expect(this.page).not.toHaveURL(/\/register$/);
    await expect(this.successMessage).not.toContainText(/please fill in the information below/i);
  }
}

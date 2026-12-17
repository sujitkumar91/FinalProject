import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartLink: Locator;
  readonly cartContent: Locator;

  constructor(page: Page) {
    super(page);
    this.cartLink = page.getByRole('link', { name: /shopping cart|cart/i });
    this.cartContent = page.locator('body');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/cart');
  }

  async verifyProduct(productName: string): Promise<void> {
    await expect(this.cartContent).toContainText(productName);
  }

  async removeProduct(productName: string): Promise<void> {
    const row = this.page.locator('tr').filter({ hasText: productName });
    await expect(row).toBeVisible();
    const remove = row.locator(
      'a, button, [class*="remove"], [aria-label*="Remove"]'
    ).last();
    await remove.click();
  }
}

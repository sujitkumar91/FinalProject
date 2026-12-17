import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShopPage extends BasePage {
  readonly shopLink: Locator;

  constructor(page: Page) {
    super(page);
    this.shopLink = page.getByRole('link', { name: /shop/i });
  }

  async navigate(): Promise<void> {
    await this.page.goto('/');
    if (await this.shopLink.count()) await this.shopLink.first().click();
    // If TMCart's Shop URL differs, set it here after inspecting the application.
  }

  productLink(productName: string): Locator {
    return this.page.getByRole('link', { name: new RegExp(productName, 'i') });
  }

  async openProduct(productName: string): Promise<void> {
    const product = this.productLink(productName).first();
    await expect(product).toBeVisible();
    await product.click();
  }
}

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class WishlistPage extends BasePage {
  readonly wishlistLink: Locator;
  readonly content: Locator;

  constructor(page: Page) {
    super(page);
    this.wishlistLink = page.getByRole('link', { name: /wish list|wishlist/i });
    this.content = page.locator('body');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/wishlist');
  }

  async verifyProduct(productName: string): Promise<void> {
    await expect(this.content).toContainText(productName);
  }

  async addProductToCart(productName: string): Promise<void> {
    const row = this.page.locator('tr, article, .product, .wishlist-item').filter({ hasText: productName }).first();
    await expect(row).toBeVisible();
    const addButton = row.locator('.js-add-to-cart-button, [class*="add-to-cart"]').first();
    const allowCookies = this.page.getByRole('button', { name: /allow cookies/i });
    if (await allowCookies.isVisible().catch(() => false)) await allowCookies.click();
    await expect(addButton).toBeVisible();
    await addButton.click();
    await this.page.waitForTimeout(1500);
    await this.page.goto('/cart', { waitUntil: 'domcontentloaded' });
    await expect(this.page.locator('body')).toContainText(productName);
  }
}

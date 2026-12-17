import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly quantity: Locator;
  readonly addToCartButton: Locator;
  readonly addToWishlistButton: Locator;

  constructor(page: Page) {
    super(page);
    this.quantity = page.locator('input[name="qty"]').first();
    this.addToCartButton = page.locator('button.button-add-to-cart');
    this.addToWishlistButton = page.locator('.js-add-to-wishlist-button');
  }

  async setQuantity(quantity: number): Promise<void> {
    await expect(this.quantity).toBeVisible();
    await this.quantity.fill(String(quantity));
  }

  async addToCart(): Promise<void> {
    const allowCookies = this.page.getByRole('button', { name: /allow cookies/i });
    if (await allowCookies.isVisible().catch(() => false)) await allowCookies.click();
    await this.page.locator('#preloader-active').waitFor({ state: 'hidden', timeout: 10_000 }).catch(() => undefined);
    await expect(this.addToCartButton.first()).toBeVisible();
    await this.addToCartButton.first().click();
    await this.page.waitForTimeout(750);
  }

  async addToWishlist(): Promise<void> {
    const allowCookies = this.page.getByRole('button', { name: /allow cookies/i });
    if (await allowCookies.isVisible().catch(() => false)) await allowCookies.click();
    await this.page.locator('#preloader-active').waitFor({ state: 'hidden', timeout: 10_000 }).catch(() => undefined);
    await this.addToWishlistButton.first().click();
    await this.page.waitForTimeout(750);
  }
}

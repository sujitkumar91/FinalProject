import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { testData } from '../utils/testData';

export class CheckoutPage extends BasePage {
  readonly checkoutButton: Locator;
  readonly confirmOrderButton: Locator;
  readonly successContent: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.getByRole('link', { name: /checkout/i });
    this.confirmOrderButton = page.getByRole('button', { name: /confirm order/i });
    this.successContent = page.locator('#content');
  }

  async startCheckout(): Promise<void> {
    await this.page.goto('/cart');
    const checkout = this.page.getByRole('link', { name: /checkout|proceed/i })
      .or(this.page.getByRole('button', { name: /checkout|proceed/i }))
      .first();
    await expect(checkout).toBeVisible();
    const allowCookies = this.page.getByRole('button', { name: /allow cookies/i });
    if (await allowCookies.isVisible().catch(() => false)) await allowCookies.click();
    await this.page.locator('#preloader-active').waitFor({ state: 'hidden', timeout: 10_000 }).catch(() => undefined);
    await checkout.click();
    await expect(this.page).toHaveURL(/checkout/i);
  }

  async completeCheckout(): Promise<void> {
    const fields: Array<[string, string]> = [
      ['address[name]', `${testData.registration.firstName} ${testData.registration.lastName}`.trim()],
      ['address[email]', testData.registration.email],
      ['address[phone]', testData.registration.telephone],
      ['address[state]', 'Kerala'],
      ['address[city]', testData.registration.city],
      ['address[address]', testData.registration.address],
      ['address[zip_code]', testData.registration.postcode]
    ];

    for (const [name, value] of fields) {
      const field = this.page.locator(`input[name="${name}"]`);
      await expect(field).toBeVisible();
      await this.fillField(field, value);
      await expect(field).toHaveValue(value, { timeout: 3_000 });
    }

    const codRadio = this.page.locator('input[name="payment_method"][value="cod"]');
    const codLabel = this.page.locator('label[for="payment_cod"]');
    await expect(codLabel).toBeVisible();
    await codLabel.click();
    await expect(codRadio).toBeChecked();

    for (const [name, value] of fields) {
      const field = this.page.locator(`input[name="${name}"]`);
      await this.fillField(field, value);
    }

    const checkout = this.page.getByRole('button', { name: /^checkout$/i });
    await expect(checkout).toBeVisible();
    await checkout.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  private async fillField(field: Locator, value: string): Promise<void> {
    for (let attempt = 0; attempt < 3; attempt++) {
      await field.fill(value);
      await field.evaluate((element, nextValue) => {
        const input = element as HTMLInputElement | HTMLTextAreaElement;
        const prototype = input instanceof HTMLTextAreaElement
          ? HTMLTextAreaElement.prototype
          : HTMLInputElement.prototype;
        const valueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
        valueSetter?.call(input, nextValue);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, value);
      if ((await field.inputValue()) === value) return;
    }
    await expect(field).toHaveValue(value);
  }

  async verifyOrderSuccess(): Promise<void> {
    await expect(this.page.locator('body')).toContainText(
      /your order has been placed|order has been processed|thank you|order success/i,
      { timeout: 15_000 }
    );
  }
}

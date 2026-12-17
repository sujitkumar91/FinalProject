import { test } from '@playwright/test';
import { POManager } from '../Pages/POManager';
import { testData } from '../utils/testData';

test.describe('TMCart business flow', () => {
  test.beforeEach(async ({ page }) => {
    const po = new POManager(page);
    if (process.env.TEST_USER_EMAIL && process.env.TEST_USER_PASSWORD) {
      await po.loginPage().navigate();
      await po.loginPage().login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
      await po.loginPage().verifyLoginSuccess();
    } else {
      await po.registerPage().navigate();
      const registration = {
        ...testData.registration,
        email: `tmcart.test.${Date.now()}.${Math.random().toString(36).slice(2)}@example.com`
      };
      await po.registerPage().register(registration);
      await po.registerPage().verifyRegistrationSuccess();
    }
  });

  test('Part A: add Apple quantity 5 to cart, verify and remove', async ({ page }) => {
    const po = new POManager(page);
    await po.shopPage().navigate();
    await po.shopPage().openProduct(testData.products.apple);
    await po.productDetailsPage().setQuantity(5);
    await po.productDetailsPage().addToCart();
    await po.cartPage().navigate();
    await po.cartPage().verifyProduct(testData.products.apple);
    await po.cartPage().removeProduct(testData.products.apple);
  });

  test('Part B: add Onion to wishlist, verify, add to cart and checkout', async ({ page }) => {
    const po = new POManager(page);
    await po.shopPage().navigate();
    await po.shopPage().openProduct(testData.products.onion);
    await po.productDetailsPage().addToWishlist();
    await po.wishlistPage().navigate();
    await po.wishlistPage().verifyProduct(testData.products.onion);
    await po.wishlistPage().navigate();
    await po.wishlistPage().addProductToCart(testData.products.onion);
    await po.cartPage().navigate();
    await po.cartPage().verifyProduct(testData.products.onion);
    await po.checkoutPage().startCheckout();
    await po.checkoutPage().completeCheckout();
    await po.checkoutPage().verifyOrderSuccess();
  });
});

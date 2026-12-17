import { Page } from '@playwright/test';
import { RegisterPage } from './RegisterPage';
import { LoginPage } from './LoginPage';
import { ShopPage } from './ShopPage';
import { ProductDetailsPage } from './ProductDetailsPage';
import { CartPage } from './CartPage';
import { WishlistPage } from './WishlistPage';
import { CheckoutPage } from './CheckoutPage';

export class POManager {
  private readonly register: RegisterPage;
  private readonly login: LoginPage;
  private readonly shop: ShopPage;
  private readonly productDetails: ProductDetailsPage;
  private readonly cart: CartPage;
  private readonly wishlist: WishlistPage;
  private readonly checkout: CheckoutPage;

  constructor(page: Page) {
    this.register = new RegisterPage(page);
    this.login = new LoginPage(page);
    this.shop = new ShopPage(page);
    this.productDetails = new ProductDetailsPage(page);
    this.cart = new CartPage(page);
    this.wishlist = new WishlistPage(page);
    this.checkout = new CheckoutPage(page);
  }

  registerPage(): RegisterPage { return this.register; }
  loginPage(): LoginPage { return this.login; }
  shopPage(): ShopPage { return this.shop; }
  productDetailsPage(): ProductDetailsPage { return this.productDetails; }
  cartPage(): CartPage { return this.cart; }
  wishlistPage(): WishlistPage { return this.wishlist; }
  checkoutPage(): CheckoutPage { return this.checkout; }
}

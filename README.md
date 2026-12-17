# TMCart Playwright TypeScript Automation

This project implements the workflows in the supplied Final_Project.pdf using Playwright, TypeScript, Page Object Model (POM), and a `POManager` class.

Application: https://ecom.gotechmasters.com/

## Included scenarios

- Register a new user and verify successful registration.
- Login with invalid credentials and verify the error.
- Login with a registered user.
- Part A: select Apple, set quantity to 5, add to cart, verify it, and remove it.
- Part B: select Onion, add it to wishlist, verify it, add it to cart, and proceed through checkout.

## Requirements

- Node.js 18 or newer
- Visual Studio Code

## Setup

Open this folder in VS Code, then run:

```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env` and enter a registered test account:

```env
BASE_URL=https://ecom.gotechmasters.com/
TEST_USER_EMAIL=your-registered-email
TEST_USER_PASSWORD=your-password
```

For registration, set the test user's details in `.env`. Registration creates a new account, so use an email address that has not already been registered.

## Run tests

```bash
# Type-check
npm run typecheck

# All tests
npm test

# Individual specs
npx playwright test tests/Register.spec.ts
npx playwright test tests/Login.spec.ts
npx playwright test tests/BusinessFlow.spec.ts

# Headed browser
npx playwright test --headed

# HTML report
npx playwright show-report
```

## Project structure

```text
Pages/
  BasePage.ts
  RegisterPage.ts
  LoginPage.ts
  ShopPage.ts
  ProductDetailsPage.ts
  CartPage.ts
  WishlistPage.ts
  CheckoutPage.ts
  POManager.ts
tests/
  Register.spec.ts
  Login.spec.ts
  BusinessFlow.spec.ts
utils/
  testData.ts
playwright.config.ts
```

## Important: verify application selectors before execution

The PDF specifies the user journeys but does not provide DOM selectors, form field names, exact Shop navigation URL, or checkout-step details. The page classes therefore start with common semantic locators and common OpenCart-style selectors. They are a scaffold, not a claim that every locator has been verified against the live TMCart site.

Before running the full suite:

1. Open the site in Chromium and inspect each page with browser DevTools or Playwright Inspector.
2. Confirm registration and login field selectors in `RegisterPage.ts` and `LoginPage.ts`.
3. Confirm how Shop is reached and how product cards are linked in `ShopPage.ts`.
4. Confirm the add-to-wishlist, cart remove, and wishlist add-to-cart controls.
5. Update `CheckoutPage.ts` for the actual address, shipping, payment, terms, and confirmation steps. Checkout may require user-specific data or manual prerequisites.
6. Run each spec independently and adjust selectors based on the actual DOM.

Use `npx playwright test --debug` to inspect actions and locators. Avoid fixed `waitForTimeout` calls; prefer Playwright's auto-waiting and web-first assertions.

## Notes

- Valid-login and business-flow tests are skipped unless `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` are supplied.
- The registration test generates a unique email by default. Set a known email in `.env` if you want to reuse the account, but it must not already exist for the registration test.
- Do not commit `.env` or real credentials to GitHub.

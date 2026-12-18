import { test } from '@playwright/test';
import { POManager } from '../Pages/POManager';
import { testData } from '../utils/testData';

test.describe('TMCart login validations', () => {
  test('Login with invalid credentials displays an error', async ({ page }) => {
    const po = new POManager(page);
    await po.loginPage().navigate();
    await po.loginPage().login(testData.invalidLogin.email, testData.invalidLogin.password);
    await po.loginPage().verifyLoginError();
  });

  test('Login with registered user', async ({ page }) => {
    const po = new POManager(page);
    if (process.env.TEST_USER_EMAIL && process.env.TEST_USER_PASSWORD) {
      await po.loginPage().navigate();
      await po.loginPage().login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
    } else {
      await po.registerPage().navigate();
      await po.registerPage().register(testData.registration);
      await po.registerPage().verifyRegistrationSuccess();
      //sample
      //sample 2
      //sample 3
    }
    await po.loginPage().verifyLoginSuccess();
  });
});

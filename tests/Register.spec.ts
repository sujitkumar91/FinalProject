import { test } from '@playwright/test';
import { POManager } from '../Pages/POManager';
import { testData } from '../utils/testData';

test('Register a new TMCart user', async ({ page }) => {
  const po = new POManager(page);
  await po.registerPage().navigate();
  await po.registerPage().register(testData.registration);
  await po.registerPage().verifyRegistrationSuccess();
});

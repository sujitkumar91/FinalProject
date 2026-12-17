/**
 * Replace these values with test data accepted by TMCart.
 * For repeatable runs, use a unique email address for registration.
 */
export const testData = {
  registration: {
    firstName: process.env.TEST_USER_FIRST_NAME || 'Test',
    lastName: process.env.TEST_USER_LAST_NAME || 'User',
    email: process.env.TEST_USER_EMAIL || `tmcart.test.${Date.now()}@example.com`,
    telephone: process.env.TEST_USER_PHONE || '9999999999',
    password: process.env.TEST_USER_PASSWORD || 'Test@12345',
    confirmPassword: process.env.TEST_USER_PASSWORD || 'Test@12345',
    address: process.env.TEST_USER_ADDRESS || 'Test Address',
    city: process.env.TEST_USER_CITY || 'Kollam',
    postcode: process.env.TEST_USER_POSTCODE || '691001'
  },
  invalidLogin: {
    email: 'wrong.user@example.com',
    password: 'WrongPassword123!'
  },
  products: {
    apple: 'Apple',
    onion: 'Onion'
  }
};

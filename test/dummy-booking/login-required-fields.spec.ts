import { test, expect } from '../../fixture/test.fixture';

test.describe('Access and Authentication', () => {
  test('Rejects login with missing credentials', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // Start from the fresh booking login screen described in the plan.
    await loginPage.open();

    // 1. Leave username and password blank and submit Log in.
    await loginPage.submitLogin();

    await expect(loginPage.loginError).toHaveText('Username and password are required.');
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.searchHeading).toBeHidden();
  });
});

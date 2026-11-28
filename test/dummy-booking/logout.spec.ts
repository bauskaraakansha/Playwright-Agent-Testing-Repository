import { test, expect } from '../../fixture/test.fixture';
import { validBookingUser } from '../../test-data/dummy-booking-users';

test.describe('Access and Authentication', () => {
  test('Logs out and returns to the login screen', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // Start from the fresh booking login screen described in the plan.
    await loginPage.open();

    // 1. Sign in with the valid demo user, then select Log out.
    await loginPage.login(validBookingUser);
    await expect(loginPage.searchHeading).toBeVisible();
    await loginPage.logout();

    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.searchHeading).toBeHidden();
    await expect(loginPage.signedInUser).toBeHidden();
    await expect(loginPage.logoutButton).toBeHidden();
  });
});

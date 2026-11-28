import { test, expect } from '../../fixture/test.fixture';
import {
  invalidPasswordBookingUser,
  unknownBookingUser,
} from '../../test-data/dummy-booking-users';

test.describe('Access and Authentication', () => {
  test('Rejects invalid login credentials', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // Start from the fresh booking login screen described in the plan.
    await loginPage.open();

    // 1. Enter an unknown username or an incorrect password and submit Log in.
    await loginPage.login(unknownBookingUser);
    await expect(loginPage.loginError).toHaveText('Invalid username or password.');
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.searchHeading).toBeHidden();

    await loginPage.login(invalidPasswordBookingUser);
    await expect(loginPage.loginError).toHaveText('Invalid username or password.');
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.searchHeading).toBeHidden();
  });
});

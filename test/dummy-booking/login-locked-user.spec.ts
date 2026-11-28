import { test, expect } from '../../fixture/test.fixture';
import { lockedBookingUser } from '../../test-data/dummy-booking-users';

test.describe('Access and Authentication', () => {
  test('Blocks the locked demo account', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // Start from the fresh booking login screen described in the plan.
    await loginPage.open();

    // 1. Enter lockeduser and Test@123, then submit Log in.
    await loginPage.login(lockedBookingUser);

    await expect(loginPage.loginError).toHaveText('This account is locked. Please contact support.');
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.searchHeading).toBeHidden();
  });
});

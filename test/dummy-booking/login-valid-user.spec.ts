import { test, expect } from '../../fixture/test.fixture';
import { validBookingUser } from '../../test-data/dummy-booking-users';

test.describe('Access and Authentication', () => {
  test('Signs in with the valid demo user', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // Start from the fresh booking login screen described in the plan.
    await loginPage.open();

    // 1. Enter username testuser and password Test@123, then submit Log in.
    await loginPage.login(validBookingUser);

    await expect(loginPage.loginHeading).toBeHidden();
    await expect(loginPage.searchHeading).toBeVisible();
    await expect(loginPage.signedInUser).toContainText('Signed in as Test User');
    await expect(loginPage.bookingSteps).toBeVisible();
    await expect(loginPage.bookingSteps.getByRole('listitem')).toHaveText([
      /Search/,
      /Select flight/,
      /Passengers/,
      /Seats/,
      /Payment/,
      /Confirmation/,
    ]);
  });
});

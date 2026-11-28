import { test, expect } from '../../fixture/test.fixture';

test.describe('Access and Authentication', () => {
  test('Displays the booking login and demo guidance', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // 1. Open a fresh browser context and navigate to https://sqatools.in/dummy-booking-website/.
    await loginPage.open();

    await expect(await loginPage.pageTitle()).toContain('Dummy Flight Booking Website');
    await expect(loginPage.bookingHeading).toBeVisible();
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.demoCredentials).toContainText('testuser');
    await expect(loginPage.demoCredentials).toContainText('Test@123');
    await expect(loginPage.practiceNotice).toBeVisible();
  });
});

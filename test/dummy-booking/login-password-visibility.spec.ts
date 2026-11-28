import { test, expect } from '../../fixture/test.fixture';

test.describe('Access and Authentication', () => {
  test('Toggles password visibility and Remember me', async ({ pageManager }) => {
    const loginPage = pageManager.dummyBookingLoginPage;

    // Start from the fresh booking login screen described in the plan.
    await loginPage.open();

    // 1. Enter a password, toggle Show and Hide, and toggle Remember me on and off.
    await loginPage.enterPassword('VisibleTest123!');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.setRememberMe(true);
    await expect(loginPage.rememberMe).toBeChecked();

    await loginPage.setRememberMe(false);
    await expect(loginPage.rememberMe).not.toBeChecked();
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.searchHeading).toBeHidden();
  });
});

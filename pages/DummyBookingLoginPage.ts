import type { Locator, Page } from '@playwright/test';
import type { TestUser } from '../test-data/users';
import { BasePage } from './BasePage';

export class DummyBookingLoginPage extends BasePage {
  readonly bookingSteps: Locator;
  readonly bookingHeading: Locator;
  readonly demoCredentials: Locator;
  readonly loginError: Locator;
  readonly loginHeading: Locator;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  readonly passwordInput: Locator;
  readonly passwordVisibilityButton: Locator;
  readonly practiceNotice: Locator;
  readonly rememberMe: Locator;
  readonly searchHeading: Locator;
  readonly signedInUser: Locator;
  readonly usernameInput: Locator;

  constructor(page: Page) {
    super(page);
    this.bookingSteps = page.getByRole('list', { name: 'Booking steps' });
    this.bookingHeading = page.getByRole('heading', {
      name: 'Dummy Ticket Booking Website',
      exact: true,
    });
    this.demoCredentials = page.getByTestId('test-data');
    this.loginError = page.getByTestId('login-error');
    this.loginHeading = page.getByRole('heading', { name: 'Log in to book', exact: true });
    this.loginButton = page.getByTestId('login-button');
    this.logoutButton = page.getByTestId('logout');
    this.passwordInput = page.getByTestId('login-password');
    this.passwordVisibilityButton = page.getByRole('button', { name: /^(Show|Hide)$/ });
    this.practiceNotice = page.getByText('Never enter real card or personal details here.');
    this.rememberMe = page.getByTestId('remember-me');
    this.searchHeading = page.getByRole('heading', { name: 'Search flights', exact: true });
    this.signedInUser = page.getByTestId('user-bar');
    this.usernameInput = page.getByTestId('login-username');
  }

  async open(): Promise<void> {
    await this.navigateTo('https://sqatools.in/dummy-booking-website/');
  }

  async login(user: TestUser): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.submitLogin();
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async submitLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async setRememberMe(checked: boolean): Promise<void> {
    await this.rememberMe.setChecked(checked);
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.passwordVisibilityButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async pageTitle(): Promise<string> {
    return this.page.title();
  }
}

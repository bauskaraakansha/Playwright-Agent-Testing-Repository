import type { Page } from '@playwright/test';
import type { TestUser } from '../test-data/users';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }

  async login(user: TestUser): Promise<void> {
    await this.page.locator('#user-name').fill(user.username);
    await this.page.locator('#password').fill(user.password);
    await this.page.locator('#login-button').click();
  }
}

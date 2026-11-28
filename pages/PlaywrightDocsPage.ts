import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlaywrightDocsPage extends BasePage {
  readonly installationHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.installationHeading = page.getByRole('heading', { name: 'Installation' });
  }

  async open(): Promise<void> {
    await this.navigateTo('https://playwright.dev/');
  }

  async openGettingStarted(): Promise<void> {
    await this.page.getByRole('link', { name: 'Get started' }).click();
  }
}

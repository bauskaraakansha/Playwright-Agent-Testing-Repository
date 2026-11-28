import { test, expect } from '../fixture/test.fixture';

test.describe('Playwright documentation', () => {
  test('has a Playwright title', async ({ page, pageManager }) => {
    await pageManager.playwrightDocsPage.open();

    await expect(page).toHaveTitle(/Playwright/);
  });

  test('opens the installation guide', async ({ pageManager }) => {
    await pageManager.playwrightDocsPage.open();
    await pageManager.playwrightDocsPage.openGettingStarted();

    await expect(pageManager.playwrightDocsPage.installationHeading).toBeVisible();
  });
});

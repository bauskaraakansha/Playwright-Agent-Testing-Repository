import { test, expect } from '../fixture/test.fixture';
import { standardUser } from '../test-data/users';

test('standard user can sign in', async ({ pageManager }) => {
  await pageManager.loginPage.open();
  await pageManager.loginPage.login(standardUser);

  await expect(pageManager.inventoryPage.heading).toBeVisible();
});

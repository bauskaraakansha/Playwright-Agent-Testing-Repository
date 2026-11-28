import { test as base } from '@playwright/test';
import { PageManager } from '../pages/PageManager';

interface FrameworkFixtures {
  pageManager: PageManager;
}

export const test = base.extend<FrameworkFixtures>({
  pageManager: async ({ page }, use) => {
    await use(new PageManager(page));
  },
});

export { expect } from '@playwright/test';

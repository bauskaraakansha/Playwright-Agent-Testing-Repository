import type { Page } from '@playwright/test';
import { CartPage } from './CartPage';
import { DummyBookingLoginPage } from './DummyBookingLoginPage';
import { InventoryPage } from './InventoryPage';
import { LoginPage } from './LoginPage';
import { PlaywrightDocsPage } from './PlaywrightDocsPage';

export class PageManager {
  readonly cartPage: CartPage;
  readonly dummyBookingLoginPage: DummyBookingLoginPage;
  readonly inventoryPage: InventoryPage;
  readonly loginPage: LoginPage;
  readonly playwrightDocsPage: PlaywrightDocsPage;

  constructor(page: Page) {
    this.cartPage = new CartPage(page);
    this.dummyBookingLoginPage = new DummyBookingLoginPage(page);
    this.inventoryPage = new InventoryPage(page);
    this.loginPage = new LoginPage(page);
    this.playwrightDocsPage = new PlaywrightDocsPage(page);
  }
}

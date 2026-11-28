import type { Locator, Page } from '@playwright/test';
import type { Product } from '../test-data/products';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly items: Locator;
  readonly quantities: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.locator('.cart_item');
    this.quantities = page.locator('[data-test="item-quantity"]');
  }

  itemName(product: Product): Locator {
    return this.page.locator(`[data-test="item-${product.cartItemId}-title-link"]`);
  }
}

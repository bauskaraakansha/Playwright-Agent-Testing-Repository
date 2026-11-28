import type { Locator, Page } from '@playwright/test';
import type { Product } from '../test-data/products';
import { productButtonTestId } from '../utils/product-test-id';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByText('Products', { exact: true });
  }

  addToCartButton(product: Product): Locator {
    return this.page.locator(`[data-test="${productButtonTestId('add-to-cart', product)}"]`);
  }

  removeFromCartButton(product: Product): Locator {
    return this.page.locator(`[data-test="${productButtonTestId('remove', product)}"]`);
  }

  async addToCart(product: Product): Promise<void> {
    await this.addToCartButton(product).click();
  }

  async openCart(): Promise<void> {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  get cartBadge(): Locator {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }
}

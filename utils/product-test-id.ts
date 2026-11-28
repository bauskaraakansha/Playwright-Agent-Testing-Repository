import type { Product } from '../test-data/products';

type CartAction = 'add-to-cart' | 'remove';

export function productButtonTestId(action: CartAction, product: Product): string {
  return `${action}-${product.id}`;
}

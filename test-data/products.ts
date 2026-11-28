export interface Product {
  id: string;
  cartItemId: string;
  name: string;
  price: string;
}

export const products = {
  backpack: {
    id: 'sauce-labs-backpack',
    cartItemId: '4',
    name: 'Sauce Labs Backpack',
    price: '$29.99',
  },
  bikeLight: {
    id: 'sauce-labs-bike-light',
    cartItemId: '0',
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
  },
} satisfies Record<string, Product>;

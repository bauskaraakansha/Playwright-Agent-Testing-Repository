import { test, expect } from '../../fixture/test.fixture';
import { products } from '../../test-data/products';
import { standardUser } from '../../test-data/users';

test.describe('Add Items to the Cart', () => {
  test.beforeEach(async ({ pageManager }) => {
    await pageManager.loginPage.open();
    await pageManager.loginPage.login(standardUser);
    await expect(pageManager.inventoryPage.heading).toBeVisible();
  });

  test('Add a single item', async ({ pageManager }) => {
    // 1. From the inventory page, locate the Sauce Labs Backpack.
    const addBackpack = pageManager.inventoryPage.addToCartButton(products.backpack);
    await expect(addBackpack).toBeVisible();

    // 2. Click the Add to cart button for the backpack.
    await pageManager.inventoryPage.addToCart(products.backpack);

    // 3. Observe the shopping cart badge and the button state.
    await expect(pageManager.inventoryPage.cartBadge).toHaveText('1');
    await expect(pageManager.inventoryPage.removeFromCartButton(products.backpack)).toBeVisible();

    // 4. Open the cart by clicking the shopping cart link.
    await pageManager.inventoryPage.openCart();

    // 5. Verify that the cart page contains Sauce Labs Backpack.
    await expect(pageManager.cartPage.itemName(products.backpack)).toBeVisible();
    await expect(pageManager.cartPage.items).toHaveCount(1);

    // 6. Verify that the item quantity is 1.
    await expect(pageManager.cartPage.quantities).toHaveText('1');
  });

  test('Add multiple items', async ({ pageManager }) => {
    // 1. Add Sauce Labs Backpack to the cart.
    await pageManager.inventoryPage.addToCart(products.backpack);

    // 2. Add Sauce Labs Bike Light to the cart.
    await pageManager.inventoryPage.addToCart(products.bikeLight);

    // 3. Observe the shopping cart badge.
    await expect(pageManager.inventoryPage.cartBadge).toHaveText('2');

    // 4. Open the cart.
    await pageManager.inventoryPage.openCart();

    // 5. Verify that both products are listed.
    await expect(pageManager.cartPage.itemName(products.backpack)).toBeVisible();
    await expect(pageManager.cartPage.itemName(products.bikeLight)).toBeVisible();
    await expect(pageManager.cartPage.items).toHaveCount(2);

    // 6. Verify that each product has quantity 1.
    await expect(pageManager.cartPage.quantities).toHaveText(['1', '1']);
    await expect(pageManager.cartPage.itemName(products.backpack)).toHaveText(products.backpack.name);
    await expect(pageManager.cartPage.itemName(products.bikeLight)).toHaveText(products.bikeLight.name);
  });
});

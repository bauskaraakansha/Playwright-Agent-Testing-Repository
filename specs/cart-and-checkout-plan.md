# Sauce Demo Cart and Checkout Test Plan

**Application:** https://www.saucedemo.com/

**Seed:** `test/seed.spec.ts`

**Assumptions:**
- Start from the inventory page reached by the seed test.
- Use `standard_user` and `secret_sauce`.
- Start with an empty cart unless a scenario explicitly adds items.
- Each scenario is independent and should reset to the inventory page at the start.
- Keep test data non-production; use `John`, `Doe`, and `12345` for checkout details.

## 1. Add Items to the Cart

### 1.1 Add a single item

**Steps:**
1. From the inventory page, locate the `Sauce Labs Backpack`.
2. Click the `Add to cart` button for the backpack.
3. Observe the shopping cart badge and the button state.
4. Open the cart by clicking the shopping cart link.
5. Verify that the cart page contains `Sauce Labs Backpack`.
6. Verify that the item quantity is `1`.

**Success criteria:**
- The cart badge changes from absent to `1`.
- The backpack add button changes to `Remove`.
- The cart contains exactly one backpack.

### 1.2 Add multiple items

**Steps:**
1. Add `Sauce Labs Backpack` to the cart.
2. Add `Sauce Labs Bike Light` to the cart.
3. Observe the shopping cart badge.
4. Open the cart.
5. Verify that both products are listed.
6. Verify that each product has quantity `1`.

**Success criteria:**
- The cart badge displays `2`.
- The cart contains exactly two distinct products.
- The subtotal is the sum of the two product prices.

## 2. Remove Items from the Cart

### 2.1 Remove an item from the inventory page

**Steps:**
1. Add `Sauce Labs Backpack` to the cart.
2. Verify that the cart badge displays `1`.
3. Click `Remove` for the backpack.
4. Observe the cart badge and button state.

**Success criteria:**
- The cart badge is removed.
- The backpack button changes back to `Add to cart`.

### 2.2 Remove an item from the cart page

**Steps:**
1. Add `Sauce Labs Backpack` and `Sauce Labs Bike Light`.
2. Open the cart.
3. Click `Remove` for `Sauce Labs Backpack`.
4. Verify the remaining cart contents.

**Success criteria:**
- The backpack is no longer visible in the cart.
- The bike light remains in the cart.
- The cart badge updates to `1`.

### 2.3 Remove the final item

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Remove` for the backpack.
4. Observe the cart page.

**Success criteria:**
- The cart is empty.
- No cart item rows are displayed.
- The shopping cart badge is removed.
- `Continue Shopping` remains available.

## 3. Cart Navigation

### 3.1 Continue shopping

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Continue Shopping`.
4. Verify that the inventory page is displayed.
5. Verify that the cart badge still displays `1`.

**Success criteria:**
- The user returns to the inventory page.
- The cart contents are preserved.

## 4. Checkout Information Validation

### 4.1 Checkout without information

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Checkout`.
4. Leave the first name, last name, and postal code fields empty.
5. Click `Continue`.
6. Read the validation message.

**Success criteria:**
- The checkout remains on the information page.
- An error is displayed stating that first name is required.

### 4.2 Continue without a last name

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Checkout`.
4. Enter `John` in `First Name`.
5. Leave `Last Name` and `Postal Code` empty.
6. Click `Continue`.
7. Read the validation message.

**Success criteria:**
- The checkout remains on the information page.
- An error is displayed stating that last name is required.

### 4.3 Continue without a postal code

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Checkout`.
4. Enter `John` in `First Name`.
5. Enter `Doe` in `Last Name`.
6. Leave `Postal Code` empty.
7. Click `Continue`.
8. Read the validation message.

**Success criteria:**
- The checkout remains on the information page.
- An error is displayed stating that postal code is required.

### 4.4 Cancel checkout information

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Checkout`.
4. Enter partial checkout information.
5. Click `Cancel`.
6. Verify the resulting page.

**Success criteria:**
- The user returns to the cart page.
- The cart still contains `Sauce Labs Backpack`.

## 5. Complete an Order

### 5.1 Complete checkout for a single item

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Verify that the cart contains the backpack.
4. Click `Checkout`.
5. Enter `John` in `First Name`.
6. Enter `Doe` in `Last Name`.
7. Enter `12345` in `Zip/Postal Code`.
8. Click `Continue`.
9. Verify the checkout overview item and price information.
10. Verify that the item total equals the product price.
11. Verify that the tax is a positive amount.
12. Verify that the total equals item total plus tax.
13. Click `Finish`.

**Success criteria:**
- Checkout overview shows the correct product and quantities.
- Item total, tax, and final total are displayed.
- The final total equals item total plus tax.
- Checkout complete page displays `Thank you for your order!`.
- The order confirmation page is shown without errors.

### 5.2 Complete checkout for multiple items

**Steps:**
1. Add `Sauce Labs Backpack` and `Sauce Labs Bike Light`.
2. Open the cart.
3. Verify that both products are present.
4. Click `Checkout`.
5. Enter valid first name, last name, and postal code.
6. Click `Continue`.
7. Verify both products and quantity `1` on the overview.
8. Verify that the item total equals the sum of both product prices.
9. Verify the tax and final total.
10. Click `Finish`.

**Success criteria:**
- Both products are included in the overview.
- The item total equals the sum of both product prices.
- The final total equals item total plus tax.
- The order completes successfully.

### 5.3 Cancel from the checkout overview

**Steps:**
1. Add `Sauce Labs Backpack`.
2. Open the cart.
3. Click `Checkout`.
4. Enter valid checkout information.
5. Click `Continue`.
6. Verify the checkout overview.
7. Click `Cancel`.
8. Verify the resulting page.

**Success criteria:**
- The user returns to the inventory page.
- The cart still contains the backpack.
- The cart badge still displays `1`.

### 5.4 Return to inventory after order completion

**Steps:**
1. Complete checkout for `Sauce Labs Backpack` using valid information.
2. Verify the order confirmation page.
3. Click `Back Home`.
4. Verify that the inventory page is displayed.
5. Observe the cart badge.

**Success criteria:**
- The inventory page is displayed.
- The cart is reset and has no badge.
- The completed item can be added again.

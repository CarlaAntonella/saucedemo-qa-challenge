# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 05-error-handling.spec.ts >> Error Handling >> detectar comportamiento inconsistente en usuario error_user
- Location: tests\05-error-handling.spec.ts:5:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-test="shopping-cart-badge"]')
Expected pattern: /1|2|3/
Timeout: 8000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 8000ms
  - waiting for locator('[data-test="shopping-cart-badge"]')

```

```yaml
- button "Open Menu"
- img "Open Menu"
- text: Swag Labs Products Name (A to Z)
- combobox:
  - option "Name (A to Z)" [selected]
  - option "Name (Z to A)"
  - option "Price (low to high)"
  - option "Price (high to low)"
- link "Sauce Labs Backpack":
  - /url: "#"
  - img "Sauce Labs Backpack"
- link "Sauce Labs Backpack":
  - /url: "#"
- text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
- button "Add to cart"
- link "Sauce Labs Bike Light":
  - /url: "#"
  - img "Sauce Labs Bike Light"
- link "Sauce Labs Bike Light":
  - /url: "#"
- text: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included. $9.99
- button "Add to cart"
- link "Sauce Labs Bolt T-Shirt":
  - /url: "#"
  - img "Sauce Labs Bolt T-Shirt"
- link "Sauce Labs Bolt T-Shirt":
  - /url: "#"
- text: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt. $15.99
- button "Add to cart"
- link "Sauce Labs Fleece Jacket":
  - /url: "#"
  - img "Sauce Labs Fleece Jacket"
- link "Sauce Labs Fleece Jacket":
  - /url: "#"
- text: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office. $49.99
- button "Add to cart"
- link "Sauce Labs Onesie":
  - /url: "#"
  - img "Sauce Labs Onesie"
- link "Sauce Labs Onesie":
  - /url: "#"
- text: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel. $7.99
- button "Add to cart"
- link "Test.allTheThings() T-Shirt (Red)":
  - /url: "#"
  - img "Test.allTheThings() T-Shirt (Red)"
- link "Test.allTheThings() T-Shirt (Red)":
  - /url: "#"
- text: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton. $15.99
- button "Add to cart"
- contentinfo:
  - list:
    - listitem:
      - link "Twitter":
        - /url: https://twitter.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { env } from '../config/env';
  2  | import { test, expect } from '../fixtures/test';
  3  | 
  4  | test.describe('Error Handling', () => {
  5  |   test('detectar comportamiento inconsistente en usuario error_user', async ({ loginPage, inventoryPage }) => {
  6  |     await loginPage.goto();
  7  |     await loginPage.login(env.errorUser);
  8  |     await inventoryPage.expectLoaded();
  9  |     await inventoryPage.addProduct('Sauce Labs Fleece Jacket');
> 10 |     await expect(inventoryPage.cartBadge).toHaveText(/1|2|3/);
     |                                           ^ Error: expect(locator).toHaveText(expected) failed
  11 |   });
  12 | 
  13 |   test('implementar waits adecuados para carga de inventario', async ({ loginPage, inventoryPage }) => {
  14 |     await loginPage.goto();
  15 |     await loginPage.login(env.standardUser);
  16 |     await inventoryPage.title.waitFor({ state: 'visible' });
  17 |     await inventoryPage.expectLoaded();
  18 |   });
  19 | 
  20 |   test('manejar errores intermitentes sin waits fijos', async ({ loginPage, inventoryPage }) => {
  21 |     await loginPage.goto();
  22 |     await loginPage.login(env.standardUser);
  23 |     await expect(inventoryPage.items.first()).toBeVisible();
  24 |   });
  25 | 
  26 |   test('reducir flaky behavior validando estado antes de continuar', async ({ loginPage, inventoryPage, cartPage }) => {
  27 |     await loginPage.goto();
  28 |     await loginPage.login(env.standardUser);
  29 |     await inventoryPage.addProduct('Sauce Labs Onesie');
  30 |     await expect(inventoryPage.cartBadge).toHaveText('1');
  31 |     await inventoryPage.goToCart();
  32 |     await cartPage.expectProduct('Sauce Labs Onesie');
  33 |   });
  34 | });
  35 | 
```
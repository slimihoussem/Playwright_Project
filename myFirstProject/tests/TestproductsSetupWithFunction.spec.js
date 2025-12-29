import { test, expect } from '@playwright/test';


const cartData = require('./card-data-test2.json');
/*
// Fonction setup pour la connexion
async function setupConnection(page) {
  await page.goto(cartData.base_url);
  await page.fill('#user-name', cartData.login.username);
  await page.fill('#password', cartData.login.password);
  await page.click('#login-button');
  await expect(page.locator('.title')).toHaveText('Products');
}

test.describe('🛒 Tests panier Saucedemo avec setup', () => {
  test.beforeEach(async ({ page }) => {
    await setupConnection(page);
  });
*/

// ✅ Load storageState ONLY for this file
  test.use({
     storageState: 'storageState.json',
  });

  cartData.test_cases.forEach(testCase => {
    test(`${testCase.id} - ${testCase.description}`, async ({ page }) => {
    
    await page.goto('/inventory.html');

      // Ajout d'un seul produit
      if (testCase.action === 'add') {
        await page.click(`text=${testCase.product_name}`);
        await page.click('button:has-text("Add to cart")');
        await page.click('.shopping_cart_link');
        const cartItems = await page.locator('.cart_item').allTextContents();
        expect(cartItems.length).toBe(testCase.expected_cart_count);
        for (const name of testCase.expected_items) {
          const itemNames = await page.locator('.inventory_item_name').allTextContents();
          expect(itemNames).toContain(name);
        }
      }

      // Ajout de plusieurs produits
      if (testCase.action === 'add_multiple') {
        for (const prod of testCase.products) {
          await page.click(`text=${prod}`);
          await page.click('button:has-text("Add to cart")');
          await page.goBack();
        }
        await page.click('.shopping_cart_link');
        const cartItems = await page.locator('.cart_item').allTextContents();
        expect(cartItems.length).toBe(testCase.expected_cart_count);
        const itemNames = await page.locator('.inventory_item_name').allTextContents();
        for (const name of testCase.expected_items) {
          expect(itemNames).toContain(name);
        }
      }

      // Ajout puis retrait d'un produit
      if (testCase.action === 'add_then_remove') {
        await page.click(`text=${testCase.product_name}`);
        await page.click('button:has-text("Add to cart")');
        await page.click('.shopping_cart_link');
        await page.click('button:has-text("Remove")');
        const cartItems = await page.locator('.cart_item');
        expect(await cartItems.count()).toBe(testCase.expected_cart_count);
      }

      // Ajout puis continuer les achats
      if (testCase.action === 'add_and_continue') {
        await page.click(`text=${testCase.product_name}`);
        await page.click('button:has-text("Add to cart")');
        await page.click('.shopping_cart_link');
        expect(await page.locator('.cart_item').count()).toBe(testCase.expected_cart_count);
        if (testCase.continue_shopping) {
          await page.click('[data-test="continue-shopping"]');
          await expect(page.locator('.title')).toHaveText('Products');
        }
      }

      // Ajout de tous les produits puis retrait de tous
      if (testCase.action === 'add_all_then_remove_all') {
        for (const prod of testCase.products) {
          await page.click(`text=${prod}`);
          await page.click('button:has-text("Add to cart")');
          await page.goBack();
        }
        await page.click('.shopping_cart_link');
        let removeBtnCount = await page.locator('button:has-text("Remove")').count();
        while (removeBtnCount > 0) {
          await page.locator('button:has-text("Remove")').first().click();
          removeBtnCount = await page.locator('button:has-text("Remove")').count();
        }
        expect(await page.locator('.cart_item').count()).toBe(testCase.expected_cart_count);
      }
    });
  });
//});
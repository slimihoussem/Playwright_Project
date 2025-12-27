// @ts-check
import { test, expect } from '@playwright/test';

test('has title saucedemo', async ({ page }) => {
  await page.goto('https://saucedemo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);
}); 

test('Connexion réussie sur SauceDemo and check is OK', async ({ page }) => {
  // 1. Aller sur le site SauceDemo
  await page.goto('https://www.saucedemo.com/');
  
  // 2. Remplir les champs de connexion
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  
  // 3. Cliquer sur le bouton Login
  await page.locator('[data-test="login-button"]').click();
  
  // 4. Vérifier que la connexion a réussi
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();

  // 5. Vérifier la liste de produits
  const productsName = await page
    .locator('.inventory_item_name')
    .allTextContents();

  const expectedProductName = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)'
  ];

  expect(productsName.sort()).toEqual(expectedProductName.sort());
});



test('Connexion réussie sur SauceDemo and check is not OK', async ({ page }) => {
  // 1. Aller sur le site SauceDemo
  await page.goto('https://www.saucedemo.com/');
  
  // 2. Remplir les champs de connexion
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  
  // 3. Cliquer sur le bouton Login
  await page.locator('[data-test="login-button"]').click();
  
  // 4. Vérifier que la connexion a réussi
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();

  // 5. Vérifier la liste de produits
  const productsName = await page
    .locator('.inventory_item_name')
    .allTextContents();

  const expectedProductName = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Test.allTheThings() T-Shirt (Red)'
  ];

  expect(productsName.sort()).toEqual(expectedProductName.sort());
});

import { test, expect } from '@playwright/test';


const TestData = require('./card-data-test.json');

test.describe('🧪 Use Cases - Cart Management', () => {

  // 🔐 Exécuté AVANT chaque UC → garantit l’indépendance
  test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', TestData.login.username);

    await page.fill('#password', TestData.login.password);

    await page.click('#login-button');
  });

  // 🧹 Exécuté APRÈS chaque UC → nettoyage de l’état
  test.afterEach(async ({ page }) => {
    const removeButtons = page.locator('[data-test^="remove-"]');
    const count = await removeButtons.count();

    console.log(`🧹 [AFTER] ${count} produit(s) à supprimer`);

    for (let i = 0; i < count; i++) {
      await removeButtons.first().click();
      console.log(`🧹 [AFTER] Produit ${i + 1} supprimé`);
    }
  });

  // 🔁 Génération dynamique : 1 test Playwright PAR UC
  TestData.test_cases.forEach((UC, index) => {

    test(`UC-${index + 1}: ${UC.action}`, async ({ page }) => {

      console.log(`🚀 [START] UC-${index + 1} → Action: ${UC.action}`);

      switch (UC.action) {

        // 🟢 UC : Ajouter un seul produit
        case "add": {
          const productId = UC.product_name.toLowerCase().replace(/ /g, '-');
          console.log(`➕ [ADD] Ajout du produit: ${UC.product_name}`);

          await page.click(`[data-test="add-to-cart-${productId}"]`);

          await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
          console.log('✅ [ASSERT] Badge panier = 1');
          break;
        }

        // 🟢 UC : Ajouter plusieurs produits
        case "add_multiple": {
          console.log(`➕➕ [ADD_MULTIPLE] ${UC.products.length} produits`);

          for (const product of UC.products) {
            const productId = product.toLowerCase().replace(/ /g, '-');
            console.log(`➕ [ADD] Ajout du produit: ${product}`);
            await page.click(`[data-test="add-to-cart-${productId}"]`);
          }

          await expect(page.locator('.shopping_cart_badge'))
            .toHaveText(String(UC.products.length));
          console.log(`✅ [ASSERT] Badge panier = ${UC.products.length}`);
          break;
        }

        // 🟡 UC : Ajouter puis retirer un produit
        case "add_then_remove": {
          const productId = UC.product_name.toLowerCase().replace(/ /g, '-');

          console.log(`➕ [ADD] Ajout du produit: ${UC.product_name}`);
          await page.click(`[data-test="add-to-cart-${productId}"]`);

          console.log(`➖ [REMOVE] Suppression du produit: ${UC.product_name}`);
          await page.click(`[data-test="remove-${productId}"]`);

          await expect(page.locator('.shopping_cart_badge')).toBeHidden();
          console.log('✅ [ASSERT] Panier vide');
          break;
        }

        // 🔵 UC : Ajouter et continuer le shopping
        case "add_and_continue": {
          const productId = UC.product_name.toLowerCase().replace(/ /g, '-');

          console.log(`➕ [ADD] Ajout du produit: ${UC.product_name}`);
          await page.click(`[data-test="add-to-cart-${productId}"]`);

          console.log('➡️ [NAV] Aller au panier');
          await page.click('.shopping_cart_link');

          console.log('➡️ [NAV] Continuer le shopping');
          await page.click('[data-test="continue-shopping"]');

          await expect(page).toHaveURL(/inventory/);
          console.log('✅ [ASSERT] Retour sur la page inventory');
          break;
        }

        // 🔴 UC : Ajouter tous les produits
        case "add_all_then_remove_all": {
          console.log(`➕➕➕ [ADD_ALL] ${UC.products.length} produits`);

          for (const product of UC.products) {
            const productId = product.toLowerCase().replace(/ /g, '-');
            console.log(`➕ [ADD] Ajout du produit: ${product}`);
            await page.click(`[data-test="add-to-cart-${productId}"]`);
          }

          await expect(page.locator('.shopping_cart_badge'))
            .toHaveText(String(UC.products.length));
          console.log(`✅ [ASSERT] Badge panier = ${UC.products.length}`);

          // Suppression faite dans afterEach
          break;
        }

        // ❌ Action inconnue
        default:
          console.error(`❌ [ERROR] Action inconnue: ${UC.action}`);
          throw new Error(`Action inconnue: ${UC.action}`);
      }

      console.log(`🏁 [END] UC-${index + 1} terminé avec succès`);
    });
  });
});

import { expect } from '@playwright/test';

/**
 * Function to test login with user, password, and expected result
 * @param {import('@playwright/test').Page} page
 * @param {string} username
 * @param {string} password
 * @param {boolean|undefined} shouldSucceed - true/false for expected result, undefined to skip assertions
 */
export async function testLogin(page, username, password, shouldSucceed) {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', username.replace(/ /g, ''));
  await page.fill('#password', password);
  await page.click('#login-button');
  if (shouldSucceed) {
    await expect(page).toHaveURL(/inventory/);
  } else {
    await expect(page).not.toHaveURL(/inventory/);
  }
}
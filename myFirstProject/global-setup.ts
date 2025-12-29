// global-setup.ts
import type { FullConfig } from '@playwright/test';
import { chromium, expect } from '@playwright/test';
import cartData from './tests/card-data-test2.json';

async function globalSetup(config: FullConfig) {
  console.log('🌍 Running global setup function...');

  // Get baseURL from playwright.config.ts
  const { baseURL } = config.projects[0].use;
  console.log(`🔗 Base URL is: ${baseURL}`);

  // Launch browser manually (required in global setup)
  const browser = await chromium.launch();
  const page = await browser.newPage();

  console.log('🔐 Performing authentication...');

  await page.goto(baseURL!);
  await page.fill('#user-name', cartData.login.username);
  await page.fill('#password', cartData.login.password);
  await page.click('#login-button');

  // Verify login success
  await expect(page.locator('.title')).toHaveText('Products');
  console.log('✅ Authentication successful');

  // Save authentication state
  await page.context().storageState({ path: 'storageState.json' });
  console.log('💾 Auth state saved to storageState.json');

  //await browser.close();
  //console.log('🏁 Global setup finished.');
  
}

export default globalSetup;

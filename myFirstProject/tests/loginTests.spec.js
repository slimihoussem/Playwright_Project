// @ts-check
import { test } from '@playwright/test';
import { testLogin } from '../utils/loginUtils.js';
import { readFileSync } from 'fs';
import { join } from 'path';

// Load test data from JSON file
const testDataPath = join(__dirname, 'testCaseConnection.json');
const loginTestData = JSON.parse(readFileSync(testDataPath, 'utf-8')).test_cases;

// Generate tests for each user
loginTestData.forEach(({ description, username, password, expected_result }, index) => {
  const shouldSucceed = expected_result === 'pass';
  const resultText = shouldSucceed ? 'should succeed' : 'should fail';
  test(`${index + 1}: ${description} - ${resultText}`, async ({ page }) => {
    await testLogin(page, username, password, shouldSucceed);
  });
});
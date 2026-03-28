import { test, expect } from '@playwright/test';

test('Login Test - Valid Credentials', async ({ page }) => {
  
  // Open URL
  await page.goto('https://example.com/login');

  // Enter username
  await page.fill('#username', 'testuser');

  // Enter password
  await page.fill('#password', 'password123');

  // Click login button
  await page.click('#loginBtn');

  // Validate successful login (dashboard visible)
  await expect(page).toHaveURL('https://example.com/dashboard');
  await expect(page.locator('text=Welcome')).toBeVisible();
});

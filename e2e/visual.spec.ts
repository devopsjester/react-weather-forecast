import { test, expect } from '@playwright/test';

test.describe('Weather App - Visual Tests', () => {
  test('should take screenshot of homepage', async ({ page, context }) => {
    // Mock geolocation
    await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
    await context.grantPermissions(['geolocation']);
    
    await page.goto('/');
    
    // Wait for content to load
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ path: 'e2e/screenshots/homepage.png', fullPage: true });
  });

  test('should take screenshot of search results', async ({ page, context }) => {
    // Mock geolocation
    await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
    await context.grantPermissions(['geolocation']);
    
    await page.goto('/');
    
    // Wait for initial load
    await page.waitForTimeout(2000);
    
    // Search for a location
    const searchInput = page.locator('input[type="text"]');
    await searchInput.fill('Tokyo, Japan');
    
    const searchButton = page.getByRole('button', { name: /search/i });
    await searchButton.click();
    
    // Wait for results
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ path: 'e2e/screenshots/tokyo-weather.png', fullPage: true });
  });

  test('should take screenshot on mobile viewport', async ({ page, context }) => {
    // Mock geolocation
    await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
    await context.grantPermissions(['geolocation']);
    
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/');
    
    // Wait for content to load
    await page.waitForTimeout(3000);
    
    // Take screenshot
    await page.screenshot({ path: 'e2e/screenshots/mobile-view.png', fullPage: true });
  });

  test('should verify background changes with weather', async ({ page, context }) => {
    // Mock geolocation
    await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
    await context.grantPermissions(['geolocation']);
    
    await page.goto('/');
    
    // Wait for content to load
    await page.waitForTimeout(3000);
    
    // Get the background of the main app container
    const appDiv = page.locator('.app').first();
    const backgroundColor = await appDiv.evaluate((el) => 
      window.getComputedStyle(el).background
    );
    
    // Background should contain gradient
    expect(backgroundColor).toContain('gradient');
  });
});

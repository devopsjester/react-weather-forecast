import { test, expect } from '@playwright/test';

test.describe('Weather App', () => {
  test.beforeEach(async ({ page, context }) => {
    // Mock geolocation to avoid browser permission prompts
    await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
    await context.grantPermissions(['geolocation']);
    
    // Navigate to the app
    await page.goto('/');
  });

  test('should display the app title', async ({ page }) => {
    await expect(page.locator('h1').first()).toContainText('Weather App');
  });

  test('should display search bar', async ({ page }) => {
    const searchInput = page.locator('input[type="text"]');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute('placeholder', /enter city/i);
  });

  test('should display loading state initially', async ({ page }) => {
    // Check for loading spinner or text
    const loadingText = page.getByText(/loading weather data/i);
    await expect(loadingText).toBeVisible();
  });

  test('should search for a location', async ({ page }) => {
    // Wait for initial load to complete
    await page.waitForTimeout(2000);
    
    // Fill in search box
    const searchInput = page.locator('input[type="text"]');
    await searchInput.fill('London, UK');
    
    // Click search button
    const searchButton = page.getByRole('button', { name: /search/i });
    await searchButton.click();
    
    // Wait for results
    await page.waitForTimeout(2000);
    
    // Check that location is displayed (might take a moment to load)
    const locationHeading = page.locator('h1').nth(1);
    await expect(locationHeading).toBeVisible({ timeout: 10000 });
  });

  test('should display weather information after loading', async ({ page }) => {
    // Wait for weather data to load
    await page.waitForTimeout(3000);
    
    // Check for temperature display (should contain ° symbol)
    const temperature = page.locator('.temperature, [class*="temp"]');
    await expect(temperature.first()).toBeVisible({ timeout: 10000 });
  });

  test('should show forecast section', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(3000);
    
    // Look for forecast heading
    const forecastHeading = page.getByText(/forecast/i);
    await expect(forecastHeading).toBeVisible({ timeout: 10000 });
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Wait for page to load
    await page.waitForTimeout(2000);
    
    // Check that search bar is visible
    const searchInput = page.locator('input[type="text"]');
    await expect(searchInput).toBeVisible();
    
    // Check that app title is visible
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('should have proper page title', async ({ page }) => {
    await expect(page).toHaveTitle(/React App/i);
  });

  test('search button should be disabled when input is empty', async ({ page }) => {
    // Wait for initial load
    await page.waitForTimeout(2000);
    
    const searchInput = page.locator('input[type="text"]');
    const searchButton = page.getByRole('button', { name: /search/i });
    
    // Clear input
    await searchInput.clear();
    
    // Check button is disabled
    await expect(searchButton).toBeDisabled();
  });

  test('search button should be enabled when input has text', async ({ page }) => {
    // Wait for initial load
    await page.waitForTimeout(2000);
    
    const searchInput = page.locator('input[type="text"]');
    const searchButton = page.getByRole('button', { name: /search/i });
    
    // Fill input
    await searchInput.fill('Paris');
    
    // Check button is enabled
    await expect(searchButton).toBeEnabled();
  });
});

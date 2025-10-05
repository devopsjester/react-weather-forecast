# Playwright E2E Testing Guide

## Overview

Playwright has been set up to run end-to-end tests on the Weather App. It will automatically start the development server, run tests in multiple browsers, and generate detailed reports.

---

## 📦 What's Installed

- **@playwright/test** - Playwright test runner
- **playwright** - Playwright browsers (Chromium, Firefox, WebKit)

Browsers installed:
- ✅ Chromium (Chrome/Edge)
- ✅ Firefox
- ✅ WebKit (Safari)

---

## 🚀 Quick Start

### Run All E2E Tests
```bash
npm run test:e2e
```

This will:
1. Start the React development server on `http://localhost:3000`
2. Run tests in all configured browsers
3. Generate an HTML report

### Run Tests with UI Mode (Interactive)
```bash
npm run test:e2e:ui
```

This opens Playwright's UI mode where you can:
- See tests running in real-time
- Debug tests interactively
- View traces and screenshots
- Time travel through test steps

### Run Tests in Headed Mode (See Browser)
```bash
npm run test:e2e:headed
```

Watch the tests run in actual browser windows.

### Run Tests in Specific Browser
```bash
npm run test:e2e:chromium
```

Or directly with Playwright:
```bash
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project="Mobile Chrome"
```

### Debug Tests
```bash
npm run test:e2e:debug
```

Opens Playwright Inspector for step-by-step debugging.

---

## 📝 Test Files

### Location
All Playwright tests are in the `e2e/` directory:

```
e2e/
├── weather-app.spec.ts    # Main functional tests
├── visual.spec.ts         # Visual/screenshot tests
└── screenshots/           # Generated screenshots
```

### What's Tested

**weather-app.spec.ts** - Functional tests:
- ✅ App title displays correctly
- ✅ Search bar is visible and functional
- ✅ Loading state shows initially
- ✅ Location search works
- ✅ Weather information displays
- ✅ Forecast section appears
- ✅ Responsive design on mobile
- ✅ Search button enables/disables correctly

**visual.spec.ts** - Visual tests:
- ✅ Homepage screenshot capture
- ✅ Search results screenshot
- ✅ Mobile viewport screenshot
- ✅ Background gradient verification

---

## 🎯 Test Projects

Tests run on 5 different configurations:

1. **chromium** - Desktop Chrome
2. **firefox** - Desktop Firefox
3. **webkit** - Desktop Safari
4. **Mobile Chrome** - Pixel 5 viewport
5. **Mobile Safari** - iPhone 12 viewport

---

## 📊 View Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

This opens a browser with:
- Test results for each browser
- Screenshots on failure
- Traces for debugging
- Execution times

---

## 🔧 Common Commands

### Run Specific Test File
```bash
npx playwright test e2e/weather-app.spec.ts
```

### Run Specific Test
```bash
npx playwright test -g "should display the app title"
```

### Run Tests in Parallel
```bash
npx playwright test --workers=4
```

### Update Snapshots (if using visual comparison)
```bash
npx playwright test --update-snapshots
```

### Generate Tests with Codegen
```bash
npm run playwright:codegen
```

This opens your app and records your actions as test code!

---

## 🐛 Debugging Tests

### Method 1: Debug Mode
```bash
npm run test:e2e:debug
```

Features:
- Step through each action
- Pause/resume execution
- Inspect page state
- View console logs

### Method 2: UI Mode
```bash
npm run test:e2e:ui
```

Features:
- Watch tests run
- Time travel debugging
- View DOM snapshots
- See network requests

### Method 3: Add Breakpoints in Code
```typescript
await page.pause(); // Pauses test execution
```

### Method 4: Enable Verbose Logging
```bash
DEBUG=pw:api npx playwright test
```

---

## 📸 Screenshots

Screenshots are saved in `e2e/screenshots/`:
- `homepage.png` - Initial app load
- `tokyo-weather.png` - Search results example
- `mobile-view.png` - Mobile viewport

Auto-generated on test failure:
- `test-results/` directory contains failure artifacts

---

## ⚙️ Configuration

The `playwright.config.ts` file configures:

- **testDir**: `./e2e` - Where test files are located
- **baseURL**: `http://localhost:3000` - App URL
- **webServer**: Auto-starts dev server before tests
- **use.trace**: Captures traces on retry
- **use.screenshot**: Takes screenshots on failure
- **projects**: Defines browsers to test

### Customize Configuration

Edit `playwright.config.ts` to:
- Change timeout values
- Add more browsers
- Modify viewport sizes
- Configure video recording
- Set up CI/CD settings

---

## 🎬 Recording Tests

### Generate Test Code Automatically
```bash
npm run playwright:codegen
```

Steps:
1. Opens browser and your app
2. Interact with the app normally
3. Playwright generates test code
4. Copy generated code to test file

---

## 🌐 Testing Different Scenarios

### Test with Mocked Location
Tests automatically mock geolocation to avoid permission prompts:

```typescript
await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
await context.grantPermissions(['geolocation']);
```

### Test Error States
Add tests for error scenarios:

```typescript
test('should show error for invalid location', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2000);
  
  await page.locator('input[type="text"]').fill('InvalidCity12345');
  await page.getByRole('button', { name: /search/i }).click();
  
  await expect(page.getByText(/not found/i)).toBeVisible({ timeout: 5000 });
});
```

---

## 📈 Best Practices

### 1. Wait for Elements Properly
```typescript
// Good - wait for visibility
await expect(page.locator('.temperature')).toBeVisible({ timeout: 10000 });

// Avoid - arbitrary timeouts
await page.waitForTimeout(5000); // Use sparingly
```

### 2. Use Specific Selectors
```typescript
// Good
await page.getByRole('button', { name: /search/i });

// Less specific
await page.locator('button').first();
```

### 3. Test User Flows, Not Implementation
```typescript
// Good - tests what user sees
await expect(page.getByText(/Weather App/i)).toBeVisible();

// Less good - tests implementation details
await expect(page.locator('.app-title')).toBeVisible();
```

### 4. Keep Tests Independent
Each test should run independently without relying on other tests.

---

## 🔄 Continuous Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: 18
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npm run test:e2e
    - uses: actions/upload-artifact@v4
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

---

## 📚 Resources

### Official Documentation
- [Playwright Docs](https://playwright.dev)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

### Useful Features
- **Trace Viewer**: Visual trace of test execution
- **Code Generator**: Record interactions as code
- **Inspector**: Debug tool with step-through
- **UI Mode**: Interactive test running

---

## 🎯 Next Steps

1. **Run your first test:**
   ```bash
   npm run test:e2e
   ```

2. **Try UI mode:**
   ```bash
   npm run test:e2e:ui
   ```

3. **Generate tests with Codegen:**
   ```bash
   npm run playwright:codegen
   ```

4. **Add more tests** in `e2e/` directory

5. **View test reports:**
   ```bash
   npx playwright show-report
   ```

---

## 🆘 Troubleshooting

### Port 3000 Already in Use
Kill the existing process:
```bash
lsof -ti:3000 | xargs kill -9
```

### Browsers Not Installing
```bash
npx playwright install --with-deps
```

### Tests Timing Out
Increase timeout in `playwright.config.ts`:
```typescript
use: {
  timeout: 30000, // 30 seconds per test
}
```

### Clear Test Cache
```bash
rm -rf playwright-report test-results
```

---

Happy Testing! 🎭

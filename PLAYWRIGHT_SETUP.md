# Playwright MCP Server Setup - Complete Guide

## ✅ What Has Been Installed

I've set up Playwright for end-to-end testing of your Weather App. Here's what was added:

### 1. Playwright Packages
- **@playwright/test@1.55.1** - Test runner and assertions
- **playwright@1.55.1** - Browser automation

### 2. Configuration Files
- **playwright.config.ts** - Main Playwright configuration
  - Configures 5 test projects (Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari)
  - Auto-starts dev server on port 3000
  - Captures screenshots on failure
  - Enables traces for debugging

### 3. Test Files
- **e2e/weather-app.spec.ts** - Main functional tests (10 tests)
  - App title display
  - Search functionality
  - Loading states
  - Weather information display
  - Responsive design
  - Form validation

- **e2e/visual.spec.ts** - Visual/screenshot tests (4 tests)
  - Homepage screenshots
  - Search results capture
  - Mobile viewport screenshots
  - Background gradient verification

### 4. NPM Scripts Added
```json
"test:e2e": "playwright test"
"test:e2e:ui": "playwright test --ui"
"test:e2e:headed": "playwright test --headed"
"test:e2e:chromium": "playwright test --project=chromium"
"test:e2e:debug": "playwright test --debug"
"playwright:codegen": "playwright codegen http://localhost:3000"
```

### 5. Documentation
- **PLAYWRIGHT.md** - Comprehensive Playwright guide
- Updated **.gitignore** - Excludes Playwright artifacts

---

## 🚀 How to Use Playwright

###  Step 1: Install Playwright Browsers (First Time Only)

**Important**: You need to install the browser binaries before running tests:

```bash
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browsers (~500 MB total).

### Step 2: Run Your First Test

#### Option A: Run All Tests (Headless)
```bash
npm run test:e2e
```

This will:
1. Start your React app on port 3000
2. Run 14 tests across 5 browser configurations
3. Generate an HTML report

#### Option B: Run with UI Mode (Recommended for Development)
```bash
npm run test:e2e:ui
```

Features:
- Watch tests run in real-time
- Debug interactively
- See screenshots and traces
- Time-travel through test steps

#### Option C: Run in Headed Mode (See Browser)
```bash
npm run test:e2e:headed
```

Watch tests run in actual browser windows.

#### Option D: Run Specific Browser
```bash
npm run test:e2e:chromium
```

Or:
```bash
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project="Mobile Chrome"
```

### Step 3: View Test Results

After running tests, open the HTML report:

```bash
npx playwright show-report
```

---

## 🎯 Quick Commands Reference

| Command | Description |
|---------|-------------|
| `npx playwright install` | Install browsers (first time only) |
| `npm run test:e2e` | Run all tests |
| `npm run test:e2e:ui` | Interactive UI mode |
| `npm run test:e2e:headed` | See browsers while testing |
| `npm run test:e2e:debug` | Debug with Playwright Inspector |
| `npm run playwright:codegen` | Record actions as test code |
| `npx playwright show-report` | View test results |

---

## 📝 Test Files Structure

```
e2e/
├── weather-app.spec.ts    # Functional tests
│   ├── should display the app title
│   ├── should display search bar
│   ├── should display loading state initially
│   ├── should search for a location
│   ├── should display weather information
│   ├── should show forecast section
│   ├── should be responsive on mobile
│   ├── should have proper page title
│   ├── search button disabled when empty
│   └── search button enabled with text
│
├── visual.spec.ts         # Visual tests
│   ├── homepage screenshot
│   ├── search results screenshot
│   ├── mobile viewport screenshot
│   └── background gradient verification
│
└── screenshots/           # Generated screenshots
    ├── homepage.png
    ├── tokyo-weather.png
    └── mobile-view.png
```

---

## 🎬 Interactive Test Recording

Generate tests automatically by recording your actions:

```bash
npm run playwright:codegen
```

This opens your app and Playwright Inspector. Interact with your app normally, and Playwright generates the test code for you!

---

## 🐛 Debugging Tests

### Method 1: UI Mode (Best)
```bash
npm run test:e2e:ui
```

- Click on any test
- Watch it run step-by-step
- Inspect DOM at each step
- See network requests
- View screenshots

### Method 2: Debug Mode
```bash
npm run test:e2e:debug
```

Opens Playwright Inspector:
- Step through each action
- Pause/resume execution
- Inspect page state
- Try selectors

### Method 3: Add Breakpoint in Code
```typescript
await page.pause(); // Pauses execution here
```

---

## 📊 What Tests Cover

### Functional Tests (weather-app.spec.ts)
✅ Page loads correctly
✅ Search bar is visible and functional
✅ Loading spinner appears
✅ Location search works with real API calls
✅ Weather data displays after loading
✅ 3-day forecast is shown
✅ Responsive on mobile devices
✅ Form validation (button enable/disable)

### Visual Tests (visual.spec.ts)
✅ Screenshots captured for different states
✅ Mobile viewport rendering
✅ Background gradients verified
✅ Visual regression potential

---

## 🌐 Browser Coverage

Tests run on:
- ✅ **Chromium** - Chrome, Edge, Brave
- ✅ **Firefox** - Mozilla Firefox
- ✅ **WebKit** - Safari
- ✅ **Mobile Chrome** - Android simulation
- ✅ **Mobile Safari** - iOS simulation

---

## 💡 Best Practices

### 1. Geolocation Mocking
Tests automatically mock geolocation to avoid browser permission prompts:

```typescript
await context.setGeolocation({ latitude: 40.7128, longitude: -74.006 });
await context.grantPermissions(['geolocation']);
```

### 2. Waiting for Elements
```typescript
// Good - wait for element to be visible
await expect(page.locator('.temperature')).toBeVisible({ timeout: 10000 });

// Avoid - arbitrary timeouts (used sparingly in tests for API calls)
await page.waitForTimeout(2000);
```

### 3. Selectors Priority
1. User-facing attributes: `page.getByRole('button', { name: /search/i })`
2. Test IDs: `page.getByTestId('search-button')`
3. CSS selectors: `page.locator('.search-button')` (last resort)

---

## 🚨 Troubleshooting

### Issue: Browsers Not Installed
**Solution:**
```bash
npx playwright install
```

### Issue: Port 3000 Already in Use
**Solution:**
```bash
lsof -ti:3000 | xargs kill -9
```

### Issue: Tests Timeout
**Solution:** Increase timeout in `playwright.config.ts`:
```typescript
use: {
  timeout: 30000, // 30 seconds
}
```

### Issue: Can't Find @playwright/test Module
**Solution:**
```bash
npm install
npx playwright install
```

---

## 📚 Additional Resources

- **PLAYWRIGHT.md** - Comprehensive guide with all details
- [Playwright Documentation](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-playwright)

---

## 🎯 Next Steps

1. **Install browsers** (one-time):
   ```bash
   npx playwright install
   ```

2. **Run tests in UI mode** (recommended first time):
   ```bash
   npm run test:e2e:ui
   ```

3. **Try code generation**:
   ```bash
   npm run playwright:codegen
   ```

4. **Add your own tests** in `e2e/` directory

5. **View detailed guide**: Open `PLAYWRIGHT.md`

---

## 📦 Files Created

- `playwright.config.ts` - Configuration
- `e2e/weather-app.spec.ts` - Functional tests (10 tests)
- `e2e/visual.spec.ts` - Visual tests (4 tests)
- `e2e/screenshots/` - Screenshot directory
- `PLAYWRIGHT.md` - Comprehensive guide
- Updated `package.json` - Added scripts
- Updated `.gitignore` - Exclude test artifacts

---

## ✨ Summary

You now have:
- ✅ Playwright installed and configured
- ✅ 14 end-to-end tests ready to run
- ✅ 5 browser configurations
- ✅ Interactive debugging tools
- ✅ Screenshot capture
- ✅ Test recording capability
- ✅ Comprehensive documentation

**Start testing now:**
```bash
npx playwright install  # First time only
npm run test:e2e:ui     # Run tests interactively
```

Happy Testing! 🎭

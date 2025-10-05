# Troubleshooting Guide

## Common Issues and Solutions

### Issue: "Reverse geocoding API error: Bad Request"

**Cause:** The app couldn't determine your location from coordinates.

**Solutions:**
1. **Refresh the page** - The fix has been applied using BigDataCloud API
2. **Manually search** - Use the search bar to enter a city:
   - `New York, New York`
   - `London, UK`
   - `Tokyo, Japan`

### Issue: Location Permission Denied

**Cause:** Browser blocked location access.

**Solutions:**
1. **Allow location permission** when prompted
2. **Check browser settings:**
   - Chrome: Settings → Privacy and Security → Site Settings → Location
   - Firefox: Preferences → Privacy & Security → Permissions → Location
   - Safari: Preferences → Websites → Location
3. **Use search instead** - Manually search for your city

### Issue: Port 3000 Already in Use

**Cause:** Another process is using port 3000.

**Solutions:**
1. **Use another port** - The app will ask if you want to use port 3001
2. **Kill the process:**
   ```bash
   lsof -ti:3000 | xargs kill -9
   npm start
   ```

### Issue: Weather Data Not Loading

**Symptoms:** Loading spinner doesn't stop, or no weather displays.

**Solutions:**
1. **Check internet connection**
2. **Wait 30 seconds** - APIs might be slow
3. **Check browser console** (F12) for errors
4. **Try a different location** using search
5. **Refresh the page**

### Issue: "Network Error" or "Failed to Fetch"

**Cause:** API is unreachable or network issues.

**Solutions:**
1. **Check internet connection**
2. **Disable VPN/Proxy** temporarily
3. **Check firewall settings**
4. **Try again in a few minutes** - API might be temporarily down

### Issue: Location Not Found

**Symptoms:** "Location not found" error after searching.

**Cause:** City name not recognized or spelled incorrectly.

**Solutions:**
1. **Check spelling** of city name
2. **Include country:** `Paris, France` instead of just `Paris`
3. **Try variations:**
   - `New York, New York` or `New York, NY`
   - `Los Angeles, California` or `Los Angeles, CA`
4. **Use English names** where possible

### Issue: Background Not Changing

**Cause:** Weather condition not mapped to background.

**Solutions:**
1. **Wait for weather to load** completely
2. **Refresh the page**
3. **Check console** (F12) for any errors
4. This is normal - background changes based on weather condition and time of day

### Issue: Temperature Shows Wrong Units

**Symptoms:** Celsius when expecting Fahrenheit, or vice versa.

**Explanation:** Units are automatic:
- **USA locations** → Fahrenheit (°F) and mph
- **Other locations** → Celsius (°C) and km/h

This is by design and cannot be changed manually.

### Issue: App Not Loading (Blank Page)

**Solutions:**
1. **Clear browser cache:**
   - Chrome: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)
   - Select "Cached images and files"
   - Clear and reload
2. **Try a different browser**
3. **Check if server is running:**
   ```bash
   npm start
   ```
4. **Rebuild the app:**
   ```bash
   npm run build
   ```

### Issue: Tests Failing

**For Jest Tests:**
```bash
npm test -- --clearCache
npm test
```

**For Playwright Tests:**
```bash
npx playwright install
npm run test:e2e
```

### Issue: Development Server Won't Start

**Symptoms:** "Error: listen EADDRINUSE" or port errors.

**Solutions:**
1. **Kill existing process:**
   ```bash
   killall node
   npm start
   ```
2. **Use a different port:**
   ```bash
   PORT=3002 npm start
   ```
3. **Check for stuck processes:**
   ```bash
   lsof -i :3000
   kill -9 <PID>
   ```

### Issue: Geolocation Taking Too Long

**Cause:** Browser asking for permission or calculating position.

**Solutions:**
1. **Click "Allow"** on permission prompt quickly
2. **Wait up to 30 seconds** for first load
3. **Use search instead** - it's faster
4. **Enable location services** in your OS settings

### Issue: Search Button Disabled

**Cause:** This is by design - button is disabled when search box is empty.

**Solution:** Type at least one character to enable the search button.

### Issue: Mobile View Looks Wrong

**Solutions:**
1. **Resize browser window** to trigger responsive breakpoints
2. **Use actual mobile device** or browser dev tools device mode
3. **Refresh page** after resizing
4. **Check zoom level** - should be 100%

---

## Debug Mode

### Enable Verbose Logging

Open browser console (F12) and look for logs starting with:
- `[INFO]` - Information messages
- `[WARN]` - Warnings
- `[ERROR]` - Errors

All API calls and responses are logged.

### Check Network Tab

1. Open DevTools (F12)
2. Go to Network tab
3. Look for requests to:
   - `api.bigdatacloud.net` - Reverse geocoding
   - `geocoding-api.open-meteo.com` - Location search
   - `api.open-meteo.com` - Weather data

### React DevTools

Install React Developer Tools extension to inspect component state:
- Chrome: [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- Firefox: [React DevTools](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

---

## Still Having Issues?

1. **Check console logs** (F12 → Console tab)
2. **Check network requests** (F12 → Network tab)
3. **Clear browser cache and cookies**
4. **Try a different browser**
5. **Update Node.js** to latest LTS version
6. **Reinstall dependencies:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

---

## API Status

If APIs are down, you can check their status:

- **Open-Meteo**: [open-meteo.com](https://open-meteo.com)
- **BigDataCloud**: [bigdatacloud.com](https://www.bigdatacloud.com)

Both services are free and reliable, but occasional downtime can occur.

---

## Getting Help

If none of these solutions work:

1. Check the browser console for specific error messages
2. Note the exact steps that cause the problem
3. Check if the issue happens in different browsers
4. Review the `README.md` for proper setup instructions

---

## Quick Fixes Checklist

- [ ] Refresh the page
- [ ] Clear browser cache
- [ ] Allow location permission
- [ ] Check internet connection
- [ ] Try manual search instead of auto-location
- [ ] Wait 30 seconds for API responses
- [ ] Check browser console for errors
- [ ] Try a different browser
- [ ] Restart development server
- [ ] Update Node.js and npm

---

Most issues can be resolved by refreshing the page or using the manual search feature! 🔄

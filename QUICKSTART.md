# Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the App
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`.

**Important**: Allow location access when prompted to see weather for your current location.

### 3. Run Tests
```bash
npm test
```

Press `a` to run all tests, or `q` to quit.

---

## First Time Using the App?

1. **Auto-Location**: When you first open the app, it will ask for location permission. Click "Allow" to see weather for your current location.

2. **Search for a City**: Use the search bar to find weather for any city:
   - Type: `London, UK` or `Tokyo, Japan` or `New York, New York`
   - Press "Search" or hit Enter

3. **View Weather**: You'll see:
   - Current temperature and conditions
   - Feels-like temperature
   - Humidity and wind speed
   - 3-day forecast

4. **Dynamic Background**: Notice how the background changes based on:
   - Current weather (sunny, rainy, cloudy, etc.)
   - Time of day (daytime vs nighttime)

---

## Troubleshooting

### Location Not Working?
- Make sure you've allowed location access in your browser
- Check that you're using HTTPS (or localhost)
- Try searching for a city manually instead

### API Not Responding?
- Check your internet connection
- The app uses Open-Meteo's free API (no registration needed)
- Try refreshing the page

### Tests Failing?
- Make sure all dependencies are installed: `npm install`
- Clear test cache: `npm test -- --clearCache`
- Try: `npm test -- --watchAll=false`

---

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

To serve the production build locally:
```bash
npm install -g serve
serve -s build
```

---

## Project Features

✅ Auto-detects your location  
✅ Search any city worldwide  
✅ Dynamic weather backgrounds  
✅ 3-day forecast  
✅ Imperial units (USA) / Metric units (rest of world)  
✅ No API keys needed  
✅ Fully responsive design  
✅ Comprehensive test coverage  

---

## Need Help?

Check out:
- `README.md` - Full documentation
- `IMPLEMENTATION.md` - Technical details and architecture
- Tests in `src/__tests__/` - Usage examples

Enjoy using the Weather App! 🌤️

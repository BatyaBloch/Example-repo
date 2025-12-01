# Google Places API Debugging Guide

## Quick Debug Steps

1. **Open Browser Console** (F12 → Console tab)
2. **Look for these messages:**
   - `Google Places API configured: true/false`
   - `🧪 Testing Google Places API...`
   - `✅ API is working!` or `❌ API test failed`
   - `📸 Fetching Google Places photos...`
   - `✅ X/Y activities got photos`

3. **Use the Debug Panel:**
   - Click the "🔍 Debug" button in the header
   - Click "Test Google Places API"
   - Click an activity to test photo fetching

## Common Issues & Solutions

### Issue 1: "API Key not configured"
**Solution:** 
- Go to Settings → "Google Places API Key"
- Add your API key
- Save settings

### Issue 2: "REQUEST_DENIED" error
**Causes:**
- API key is invalid
- Places API not enabled
- Places Photo API not enabled
- API key restrictions blocking requests

**Solution:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Check your API key is valid
3. Enable these APIs:
   - Places API
   - Places API (New) 
   - Places Photo API
4. Check API key restrictions (if any)

### Issue 3: "ZERO_RESULTS" for all places
**Causes:**
- Place names don't match Google's database
- Places are too obscure
- Search query format issues

**Solution:**
- This is normal for some places
- Google might not have all locations in their database
- Try searching for well-known places first

### Issue 4: Photos found but not displaying
**Causes:**
- Photo URLs are invalid
- CORS issues
- Images cached with old URLs

**Solution:**
1. Check browser console for image load errors
2. Clear browser cache
3. Check if photo URLs are valid (click them in debug panel)

### Issue 5: Photos load slowly
**Normal:** 
- Google Places API has rate limits
- 200ms delay between requests is intentional
- First load may take 10-30 seconds for many activities

## Testing in Console

Open browser console and run:

```javascript
// Test if API is configured
window.testGooglePlaces()

// Test a specific activity
const activity = {
  title: "Jerusalem Biblical Zoo",
  location: "Jerusalem, Israel",
  coordinates: { lat: 31.7683, lng: 35.2137 }
}
window.testActivityPhotos(activity)
```

## API Setup Checklist

- [ ] Google Cloud account created
- [ ] Project created in Google Cloud Console
- [ ] API key created
- [ ] Places API enabled
- [ ] Places API (New) enabled
- [ ] Places Photo API enabled
- [ ] API key added in app Settings
- [ ] API key saved successfully

## Expected Behavior

1. **On app load:**
   - Activities load from OpenStreetMap/Foursquare
   - If Google API key is configured, photos are fetched
   - Console shows: "Fetching Google Places photos..."
   - Console shows: "X/Y activities got photos"

2. **Photo fetching:**
   - Takes 10-30 seconds for many activities
   - Shows progress in console
   - Updates activities with Google photos
   - Saves to localStorage

3. **Display:**
   - Activity cards show Google photos if available
   - Falls back to placeholder images if no photos
   - Photos load asynchronously

## Still Not Working?

1. Check browser console for specific error messages
2. Use Debug Panel to test individual activities
3. Verify API key works in Google Cloud Console
4. Check network tab for failed API requests
5. Clear localStorage and reload app


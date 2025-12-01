// Debug utility for Google Places API
import { getGooglePlacesApiKey } from './localStorage'
import { findPlaceByNameAndLocation, getActivityPhotos, getApiKey } from './googlePlacesApi'

// Make test function available globally for console debugging
if (typeof window !== 'undefined') {
  window.testGooglePlaces = testGooglePlacesAPI
  window.testActivityPhotos = testActivityPhotos
  console.log('💡 Debug functions available: window.testGooglePlaces() and window.testActivityPhotos(activity)')
}

// Test if Google Places API is working
export async function testGooglePlacesAPI() {
  const apiKey = getGooglePlacesApiKey()
  
  console.log('=== Google Places API Debug ===')
  console.log('API Key configured:', !!apiKey)
  if (apiKey) {
    console.log('API Key (first 10 chars):', apiKey.substring(0, 10) + '...')
    console.log('API Key (last 4 chars):', '...' + apiKey.substring(apiKey.length - 4))
  } else {
    console.log('API Key: None')
  }
  
  if (!apiKey) {
    console.error('❌ No API key found. Add it in Settings → Google Places API Key')
    return false
  }
  
  // Test with a known place in Israel
  const testActivity = {
    title: 'Jerusalem Biblical Zoo',
    location: 'Jerusalem, Israel',
    coordinates: { lat: 31.7683, lng: 35.2137 }
  }
  
  console.log('🧪 Testing with:', testActivity.title)
  console.log('   Location:', testActivity.location)
  console.log('   Coordinates:', testActivity.coordinates)
  
  try {
    const photos = await getActivityPhotos(testActivity)
    console.log('📊 Test Results:')
    console.log('   Photos found:', photos.length)
    if (photos.length > 0) {
      console.log('   ✅ API is working!')
      console.log('   Sample photo URL:', photos[0])
      console.log('   Full photo URLs:', photos)
      return true
    } else {
      console.warn('   ⚠️ API key works but no photos found for test place')
      console.warn('   This could mean:')
      console.warn('   - Place not found in Google Places')
      console.warn('   - Place found but has no photos')
      console.warn('   - Check console above for search details')
      return false
    }
  } catch (error) {
    console.error('   ❌ API test failed:', error)
    console.error('   Error details:', error.message)
    if (error.stack) {
      console.error('   Stack:', error.stack)
    }
    return false
  }
}

// Test a specific activity
export async function testActivityPhotos(activity) {
  console.log('Testing photos for:', activity.title)
  console.log('Location:', activity.location)
  console.log('Coordinates:', activity.coordinates)
  
  try {
    const photos = await getActivityPhotos(activity)
    console.log('Result:', photos.length, 'photos found')
    if (photos.length > 0) {
      console.log('Photo URLs:', photos)
    }
    return photos
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}


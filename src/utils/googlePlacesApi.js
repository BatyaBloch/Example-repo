// Google Places API service for fetching location photos
// FREE tier: $200/month credit (sufficient for personal use)
// Get your free API key at: https://console.cloud.google.com/
// Enable: Places API, Places API (New), and Places Photo API

import { getGooglePlacesApiKey } from './localStorage'

// Get API key from environment or localStorage
export function getApiKey() {
  // Check for API key in environment variable (for production)
  if (import.meta.env.VITE_GOOGLE_PLACES_API_KEY) {
    return import.meta.env.VITE_GOOGLE_PLACES_API_KEY
  }
  
  // Check localStorage for API key (user can set it in settings)
  return getGooglePlacesApiKey()
}

// Check if API key is configured
export function isApiKeyConfigured() {
  return getApiKey() !== null
}

// Search for a place using Google Places Text Search
// Returns place details including photo references
export async function findPlaceByNameAndLocation(name, location, coordinates, retryWithNameOnly = false) {
  const apiKey = getApiKey()
  
  if (!apiKey) {
    return null
  }
  
  try {
    // Use Text Search API to find the place
    // Try with just the name first (more accurate)
    let query = name.trim()
    
    // If location is provided and name is short, include it (unless retrying)
    if (!retryWithNameOnly && location && name.length < 30) {
      query = `${name} ${location}`.trim()
    }
    
    const url = new URL('https://maps.googleapis.com/maps/api/place/textsearch/json')
    url.searchParams.set('query', query)
    url.searchParams.set('key', apiKey)
    url.searchParams.set('region', 'il') // Bias to Israel
    
    // If we have coordinates, add location bias for better results
    if (coordinates && coordinates.lat && coordinates.lng) {
      url.searchParams.set('location', `${coordinates.lat},${coordinates.lng}`)
      url.searchParams.set('radius', '50000') // 50km radius
    }
    
    console.log('🔍 Searching Google Places for:', query)
    const response = await fetch(url.toString())
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Google Places API HTTP error:', response.status, errorText)
      return null
    }
    
    const data = await response.json()
    
    if (data.status === 'OK' && data.results && data.results.length > 0) {
      const place = data.results[0]
      console.log(`✅ Found place: ${place.name} (${place.formatted_address || 'no address'})`)
      const photoCount = place.photos ? place.photos.length : 0
      console.log(`   Photos available: ${photoCount}`)
      if (photoCount > 0) {
        console.log(`   Photo references:`, place.photos.slice(0, 2).map(p => p.photo_reference?.substring(0, 20) + '...'))
      }
      return place
    } else if (data.status === 'ZERO_RESULTS') {
      console.log(`⚠️ No Google Places results for: ${query}`)
      // Try with just the name if we included location and haven't retried yet
      if (!retryWithNameOnly && location && query.includes(location)) {
        console.log(`   Retrying with just name: ${name}`)
        return findPlaceByNameAndLocation(name, null, coordinates, true)
      }
      return null
    } else if (data.status === 'REQUEST_DENIED') {
      console.error('❌ Google Places API access denied. Check your API key and enable Places API.')
      console.error('   Error message:', data.error_message)
      return null
    } else {
      console.warn('⚠️ Google Places API status:', data.status, data.error_message || '')
      return null
    }
  } catch (error) {
    console.error('❌ Error searching for place in Google Places:', error)
    return null
  }
}

// Get photo URL from Google Places photo reference
export function getPlacePhotoUrl(photoReference, maxWidth = 400) {
  const apiKey = getApiKey()
  
  if (!apiKey || !photoReference) {
    if (!apiKey) console.warn('⚠️ Missing API key for photo URL generation')
    if (!photoReference) console.warn('⚠️ Missing photo reference')
    return null
  }
  
  // Validate photo reference format
  if (typeof photoReference !== 'string' || photoReference.length < 10) {
    console.warn('⚠️ Invalid photo reference format:', photoReference)
    return null
  }
  
  // Google Places Photo API URL
  const url = new URL('https://maps.googleapis.com/maps/api/place/photo')
  url.searchParams.set('maxwidth', maxWidth.toString())
  url.searchParams.set('photoreference', photoReference)
  url.searchParams.set('key', apiKey)
  
  const photoUrl = url.toString()
  return photoUrl
}

// Get photo URLs for an activity
// Tries to find the place and get its photos
export async function getActivityPhotos(activity) {
  const apiKey = getApiKey()
  
  if (!apiKey) {
    return []
  }
  
  try {
    // Search for the place
    const place = await findPlaceByNameAndLocation(
      activity.title,
      activity.location,
      activity.coordinates
    )
    
    if (!place) {
      console.log(`No Google Place found for: ${activity.title}`)
      return []
    }
    
    if (!place.photos || place.photos.length === 0) {
      console.log(`No photos available for Google Place: ${activity.title}`)
      return []
    }
    
    // Get up to 2 photos
    const photos = place.photos.slice(0, 2).map(photo => {
      if (!photo.photo_reference) {
        console.warn(`   ⚠️ Photo missing photo_reference`)
        return null
      }
      const url = getPlacePhotoUrl(photo.photo_reference, 400)
      if (url) {
        console.log(`   📷 Generated photo URL: ${url.substring(0, 80)}...`)
      }
      return url
    }).filter(url => url !== null)
    
    if (photos.length > 0) {
      console.log(`✅ Found ${photos.length} Google photo(s) for: ${activity.title}`)
      console.log(`   Photo URLs:`, photos)
    } else {
      console.warn(`⚠️ No valid photo URLs generated for: ${activity.title}`)
    }
    
    return photos
  } catch (error) {
    console.error('Error getting activity photos:', error)
    return []
  }
}

// Batch get photos for multiple activities (with rate limiting)
export async function getActivitiesPhotos(activities, delayMs = 200) {
  const apiKey = getApiKey()
  
  if (!apiKey) {
    return activities.map(activity => ({ ...activity, googlePhotos: [] }))
  }
  
  const results = []
  
  for (let i = 0; i < activities.length; i++) {
    const activity = activities[i]
    
    try {
      const photos = await getActivityPhotos(activity)
      
      // Determine which images to use - be explicit about it
      let finalImages = activity.images || []
      
      if (photos.length > 0) {
        // Use Google photos - they're the real deal!
        finalImages = photos
        console.log(`🖼️ Setting Google photos for ${activity.title}:`, photos)
      } else if (finalImages.some(img => img && img.includes('maps.googleapis.com'))) {
        // Already have Google photos, keep them
        console.log(`✅ Keeping existing Google photos for ${activity.title}`)
      } else {
        // No Google photos, keep original placeholder images
        console.log(`⚠️ No Google photos for ${activity.title}, keeping placeholders:`, finalImages)
      }
      
      results.push({
        ...activity,
        googlePhotos: photos,
        images: finalImages
      })
      
      // Log if we got photos
      if (photos.length > 0) {
        console.log(`✅ ${activity.title}: Got ${photos.length} Google photo(s) and set them in images array`)
      }
      
      // Rate limiting: wait between requests to avoid hitting quota
      if (i < activities.length - 1) {
        await new Promise(resolve => setTimeout(resolve, delayMs))
      }
    } catch (error) {
      console.error(`Error getting photos for ${activity.title}:`, error)
      // Keep original activity if photo fetch fails
      results.push(activity)
    }
  }
  
  return results
}


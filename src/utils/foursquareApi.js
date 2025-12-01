// Foursquare Places API service for fetching real activities
// Free tier: https://developer.foursquare.com/docs/getting-started
// Get your free API key at: https://foursquare.com/developers/apps

// Activity categories that are family-friendly
// Foursquare category IDs: https://developer.foursquare.com/docs/build-with-foursquare/categories/
const FAMILY_FRIENDLY_CATEGORIES = {
  // Parks and outdoor activities
  'parks': '16000',
  'playgrounds': '16000',
  'hiking': '16000',
  'nature': '16000',
  
  // Museums and educational
  'museums': '10000',
  'children_museums': '10000',
  'science_museums': '10000',
  'history_museums': '10000',
  
  // Zoos and aquariums
  'zoos': '16000',
  'aquariums': '16000',
  
  // Beaches
  'beaches': '16000',
  
  // Entertainment
  'amusement_parks': '10000',
  'water_parks': '10000',
  
  // Sports and recreation
  'sports': '16000',
  'recreation': '16000',
  
  // Family-friendly restaurants (optional)
  'family_restaurants': '13000'
}

// Map Foursquare categories to age groups
function mapCategoryToAgeGroups(categoryId, primaryCategory) {
  // Default to all ages for most activities
  let ageGroups = ['all', 'preschool', 'elementary', 'teen', 'adult']
  
  // Children's museums and playgrounds are great for younger kids
  if (primaryCategory?.includes('children') || primaryCategory?.includes('playground')) {
    ageGroups = ['all', 'toddler', 'preschool', 'elementary', 'teen', 'adult']
  }
  
  // Hiking and nature might be less suitable for toddlers
  if (primaryCategory?.includes('hiking') || primaryCategory?.includes('mountain')) {
    ageGroups = ['all', 'preschool', 'elementary', 'teen', 'adult']
  }
  
  // Museums might be better for older kids
  if (primaryCategory?.includes('museum') && !primaryCategory?.includes('children')) {
    ageGroups = ['all', 'elementary', 'teen', 'adult']
  }
  
  return ageGroups
}

// Convert Foursquare place to activity format
function convertPlaceToActivity(place, homebase) {
  // Foursquare API v3 uses 'geocodes' for coordinates, but also has 'location'
  const geocodes = place.geocodes || {}
  const location = place.location || {}
  
  // Get coordinates from geocodes.main (preferred) or location
  const coordinates = (geocodes.main?.latitude && geocodes.main?.longitude)
    ? { lat: geocodes.main.latitude, lng: geocodes.main.longitude }
    : (location.lat && location.lng)
    ? { lat: location.lat, lng: location.lng }
    : null
  
  // Calculate ETA if we have coordinates and homebase
  let eta = null
  if (coordinates && homebase?.coordinates) {
    const distance = calculateDistance(
      homebase.coordinates.lat,
      homebase.coordinates.lng,
      coordinates.lat,
      coordinates.lng
    )
    const travelTimeMinutes = distanceToTravelTime(distance)
    if (travelTimeMinutes < 60) {
      eta = `${Math.round(travelTimeMinutes)} min`
    } else {
      const hours = Math.floor(travelTimeMinutes / 60)
      const minutes = Math.round(travelTimeMinutes % 60)
      eta = minutes > 0 ? `${hours}h ${minutes}min` : `${hours}h`
    }
  }
  
  // Get primary category name
  const primaryCategory = place.categories?.[0]?.name?.toLowerCase() || ''
  const ageGroups = mapCategoryToAgeGroups(
    place.categories?.[0]?.id,
    primaryCategory
  )
  
  // Generate tags from categories
  const tags = place.categories?.map(cat => cat.name.toLowerCase()) || []
  if (primaryCategory.includes('park')) tags.push('park', 'outdoor', 'nature')
  if (primaryCategory.includes('museum')) tags.push('museum', 'educational', 'indoor')
  if (primaryCategory.includes('zoo')) tags.push('zoo', 'animals', 'family')
  if (primaryCategory.includes('beach')) tags.push('beach', 'swimming', 'outdoor')
  if (primaryCategory.includes('hiking')) tags.push('hike', 'nature', 'outdoor')
  
  // Add family tag if it's family-friendly
  if (!tags.includes('family')) {
    tags.push('family')
  }
  
  // Build location string
  const locationParts = []
  if (location.address) locationParts.push(location.address)
  if (location.locality) locationParts.push(location.locality)
  if (location.region) locationParts.push(location.region)
  const locationString = locationParts.length > 0 
    ? locationParts.join(', ')
    : 'Location unknown'

  // Get place ID (Foursquare uses fsq_id in v3)
  const placeId = place.fsq_id || place.id || `foursquare_${Date.now()}_${Math.random()}`
  
  // Build image URLs (Foursquare photo format)
  let images = []
  if (place.photos && place.photos.length > 0) {
    images = place.photos.slice(0, 2).map(photo => {
      // Foursquare photo format: prefix + suffix
      if (photo.prefix && photo.suffix) {
        return `${photo.prefix}600x600${photo.suffix}`
      }
      // Fallback if format is different
      const photoId = photo.id || photo
      return `https://fastly.4sqi.net/img/general/600x600${photoId}.jpg`
    })
  }
  
  // If no images, use category-based fallback
  if (images.length === 0) {
    images = [
      primaryCategory.includes('beach') 
        ? 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400'
        : primaryCategory.includes('museum')
        ? 'https://images.unsplash.com/photo-1532619675605-1ede6c7edf48?w=400'
        : primaryCategory.includes('zoo')
        ? 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400'
        : 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'
    ]
  }

  return {
    id: placeId,
    title: place.name || 'Unnamed Place',
    description: place.description || place.categories?.[0]?.name || 'A great place to visit',
    location: locationString,
    coordinates: coordinates,
    eta: eta,
    images: images,
    link: place.website || place.url || `https://foursquare.com/v/${placeId}`,
    tags: [...new Set(tags)], // Remove duplicates
    ageGroups: ageGroups
  }
}

// Calculate distance between two coordinates using Haversine formula
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 3959 // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Convert distance in miles to estimated travel time in minutes
function distanceToTravelTime(distanceInMiles) {
  const averageSpeedMph = 35
  return (distanceInMiles / averageSpeedMph) * 60 // Convert to minutes
}

// Get API key from environment or localStorage
function getApiKey() {
  // Check for API key in environment variable (for production)
  if (import.meta.env.VITE_FOURSQUARE_API_KEY) {
    return import.meta.env.VITE_FOURSQUARE_API_KEY
  }
  
  // Check localStorage for API key (user can set it in settings)
  try {
    const savedKey = localStorage.getItem('foursquare_api_key')
    if (savedKey && savedKey.trim()) {
      return savedKey.trim()
    }
  } catch (error) {
    console.error('Error reading API key from localStorage:', error)
  }
  
  return null
}

// Search for places near a location
export async function searchPlacesNearLocation(location, radius = 50000, limit = 50) {
  const apiKey = getApiKey()
  
  if (!apiKey) {
    throw new Error('Foursquare API key not found. Please set it in Settings or as VITE_FOURSQUARE_API_KEY environment variable.')
  }
  
  if (!location || !location.coordinates) {
    throw new Error('Location coordinates are required')
  }
  
  const { lat, lng } = location.coordinates
  
  // Foursquare Places API endpoint
  const baseUrl = 'https://api.foursquare.com/v3/places/search'
  
  // Search for family-friendly categories
  // Using category IDs: Parks (16000), Museums (10000), etc.
  const categories = '16000,10000' // Parks and Museums
  
  const params = new URLSearchParams({
    ll: `${lat},${lng}`,
    radius: radius.toString(), // in meters
    categories: categories,
    limit: limit.toString(),
    sort: 'DISTANCE',
    fields: 'fsq_id,name,description,location,geocodes,categories,photos,website,rating' // Request specific fields
  })
  
  try {
    const response = await fetch(`${baseUrl}?${params}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': apiKey
      }
    })
    
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Foursquare API error: ${response.status} - ${errorText}`)
    }
    
    const data = await response.json()
    return data.results || []
  } catch (error) {
    console.error('Error fetching places from Foursquare:', error)
    throw error
  }
}

// Search for places in Israel (country-wide)
export async function searchPlacesInIsrael(limit = 50) {
  const apiKey = getApiKey()
  
  if (!apiKey) {
    throw new Error('Foursquare API key not found. Please set it in Settings or as VITE_FOURSQUARE_API_KEY environment variable.')
  }
  
  // Use Tel Aviv as center point for Israel-wide search
  const centerPoint = { lat: 31.7683, lng: 35.2137 } // Jerusalem center
  const radius = 200000 // ~200km radius to cover most of Israel
  
  return searchPlacesNearLocation(
    { coordinates: centerPoint },
    radius,
    limit
  )
}

// Fetch activities based on location and convert to app format
export async function fetchActivities(homebase, isIsraelWide, familyMembers, maxTravelTime = 30) {
  try {
    let places = []
    
    if (isIsraelWide) {
      // Search Israel-wide (but we'll filter by travel time later if homebase exists)
      places = await searchPlacesInIsrael(100)
    } else if (homebase && homebase.coordinates) {
      // Search near homebase
      // Convert max travel time to radius (rough estimate: 35mph average)
      const maxDistanceMiles = (maxTravelTime / 60) * 35
      const radiusMeters = maxDistanceMiles * 1609.34 // Convert miles to meters
      
      places = await searchPlacesNearLocation(homebase, radiusMeters, 100)
    } else {
      // No location specified
      return []
    }
    
    // Convert places to activities
    let activities = places.map(place => convertPlaceToActivity(place, homebase))
    
    // ALWAYS apply travel time filtering when homebase exists (regardless of isIsraelWide setting)
    // This ensures suggestions respect the user's distance preference
    if (homebase && homebase.coordinates) {
      activities = activities.map(activity => {
        if (!activity.coordinates) return { ...activity, travelTime: Infinity }
        const distance = calculateDistance(
          homebase.coordinates.lat,
          homebase.coordinates.lng,
          activity.coordinates.lat,
          activity.coordinates.lng
        )
        const travelTime = distanceToTravelTime(distance)
        return { ...activity, travelTime, distance }
      }).filter(activity => activity.travelTime <= maxTravelTime)
        .map(({ travelTime, distance, ...activity }) => activity) // Remove travelTime and distance from result
    }
    
    return activities
  } catch (error) {
    console.error('Error fetching activities:', error)
    // Return empty array on error (will fall back to mock data)
    return []
  }
}

// Check if API key is configured
export function isApiKeyConfigured() {
  return getApiKey() !== null
}


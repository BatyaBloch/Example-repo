// OpenStreetMap Nominatim API service for fetching real activities
// Completely FREE - no API key required!
// Documentation: https://nominatim.org/release-docs/develop/api/Overview/
// Usage policy: https://operations.osmfoundation.org/policies/nominatim/

// OpenStreetMap tags for family-friendly activities in Israel
const FAMILY_FRIENDLY_TAGS = [
  // Parks and nature
  { key: 'leisure', value: 'park' },
  { key: 'leisure', value: 'playground' },
  { key: 'leisure', value: 'nature_reserve' },
  { key: 'leisure', value: 'garden' },
  
  // Museums and cultural
  { key: 'tourism', value: 'museum' },
  { key: 'tourism', value: 'gallery' },
  { key: 'tourism', value: 'zoo' },
  { key: 'tourism', value: 'aquarium' },
  
  // Beaches and water
  { key: 'natural', value: 'beach' },
  { key: 'leisure', value: 'water_park' },
  { key: 'leisure', value: 'swimming_pool' },
  
  // Entertainment
  { key: 'tourism', value: 'theme_park' },
  { key: 'leisure', value: 'amusement_arcade' },
  
  // Sports and recreation
  { key: 'leisure', value: 'sports_centre' },
  { key: 'leisure', value: 'pitch' },
  
  // Historical sites
  { key: 'historic', value: 'archaeological_site' },
  { key: 'historic', value: 'monument' },
]

// Map OSM tags to age groups
function mapTagToAgeGroups(tags) {
  // Default to all ages
  let ageGroups = ['all', 'preschool', 'elementary', 'teen', 'adult']
  
  const tagString = JSON.stringify(tags).toLowerCase()
  
  // Playgrounds and children's activities are great for younger kids
  if (tagString.includes('playground') || tagString.includes('children')) {
    ageGroups = ['all', 'toddler', 'preschool', 'elementary', 'teen', 'adult']
  }
  
  // Hiking and nature might be less suitable for toddlers
  if (tagString.includes('hiking') || tagString.includes('mountain') || tagString.includes('trail')) {
    ageGroups = ['all', 'preschool', 'elementary', 'teen', 'adult']
  }
  
  // Museums might be better for older kids
  if (tagString.includes('museum') && !tagString.includes('children')) {
    ageGroups = ['all', 'elementary', 'teen', 'adult']
  }
  
  // Archaeological sites and monuments are better for older kids
  if (tagString.includes('archaeological') || tagString.includes('monument')) {
    ageGroups = ['all', 'elementary', 'teen', 'adult']
  }
  
  return ageGroups
}

// Convert OSM place to activity format
function convertPlaceToActivity(place, homebase) {
  const lat = parseFloat(place.lat)
  const lng = parseFloat(place.lon)
  const coordinates = (!isNaN(lat) && !isNaN(lng)) ? { lat, lng } : null
  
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
  
  // Extract tags from place
  const tags = []
  const tagMap = {}
  
  // Build tags from OSM data
  if (place.type) tags.push(place.type.toLowerCase())
  if (place.class) tags.push(place.class.toLowerCase())
  
  // Extract specific tags
  const placeTags = place.tags || {}
  Object.keys(placeTags).forEach(key => {
    const value = placeTags[key]
    tagMap[key] = value
    if (key === 'leisure' || key === 'tourism' || key === 'natural' || key === 'historic') {
      tags.push(value.toLowerCase())
    }
    if (key === 'name') {
      // Extract keywords from name
      const nameWords = value.toLowerCase().split(/\s+/)
      nameWords.forEach(word => {
        if (word.length > 3 && !tags.includes(word)) {
          tags.push(word)
        }
      })
    }
  })
  
  // Add common tags based on type
  if (tagMap.leisure === 'park' || tagMap.leisure === 'nature_reserve') {
    tags.push('park', 'outdoor', 'nature', 'family')
  }
  if (tagMap.tourism === 'museum') {
    tags.push('museum', 'educational', 'indoor', 'family')
  }
  if (tagMap.tourism === 'zoo') {
    tags.push('zoo', 'animals', 'family')
  }
  if (tagMap.natural === 'beach') {
    tags.push('beach', 'swimming', 'outdoor', 'family')
  }
  if (tagMap.leisure === 'playground') {
    tags.push('playground', 'kids', 'family', 'outdoor')
  }
  
  // Ensure family tag exists
  if (!tags.includes('family')) {
    tags.push('family')
  }
  
  // Build location string
  const locationParts = []
  if (placeTags['addr:street']) locationParts.push(placeTags['addr:street'])
  if (placeTags['addr:city']) locationParts.push(placeTags['addr:city'])
  if (placeTags['addr:place']) locationParts.push(placeTags['addr:place'])
  if (place.display_name) {
    // Extract city/region from display_name
    const parts = place.display_name.split(',').map(s => s.trim())
    if (parts.length > 1) {
      // Usually format is: Name, City, Region, Country
      locationParts.push(parts[1] || parts[0])
    }
  }
  const locationString = locationParts.length > 0 
    ? locationParts.join(', ')
    : (place.display_name?.split(',')[0] || 'Israel')
  
  // Get age groups
  const ageGroups = mapTagToAgeGroups(tagMap)
  
  // Generate images based on type
  const images = []
  if (tagMap.natural === 'beach') {
    images.push('https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400')
  } else if (tagMap.tourism === 'museum') {
    images.push('https://images.unsplash.com/photo-1532619675605-1ede6c7edf48?w=400')
  } else if (tagMap.tourism === 'zoo') {
    images.push('https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400')
  } else if (tagMap.leisure === 'park' || tagMap.leisure === 'nature_reserve') {
    images.push('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400')
  } else {
    images.push('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400')
  }
  
  // Build website link if available
  let link = placeTags.website || placeTags['contact:website'] || `https://www.openstreetmap.org/${place.osm_type}/${place.osm_id}`
  
  // Generate unique ID
  const placeId = `osm_${place.osm_type}_${place.osm_id}`
  
  return {
    id: placeId,
    title: place.display_name?.split(',')[0] || placeTags.name || 'Unnamed Place',
    description: placeTags.description || placeTags['description:en'] || placeTags['description:he'] || 
                 `${tagMap.tourism || tagMap.leisure || tagMap.natural || 'place'} in ${locationString}`,
    location: locationString,
    coordinates: coordinates,
    eta: eta,
    images: images,
    link: link,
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

// Search for places in Israel using OpenStreetMap Nominatim API
// This is FREE and requires NO API key!
export async function searchPlacesInIsrael(limit = 50) {
  // Use Overpass API for better performance - it's also free and part of OpenStreetMap
  // But for simplicity, we'll use Nominatim with optimized queries
  
  const allPlaces = []
  
  // Optimized: Search for multiple categories in fewer queries
  const searchQueries = [
    // Combined search for parks and nature
    { q: 'park nature reserve Israel', keys: ['leisure'], values: ['park', 'nature_reserve'] },
    // Museums
    { q: 'museum Israel', keys: ['tourism'], values: ['museum'] },
    // Zoos and aquariums
    { q: 'zoo aquarium Israel', keys: ['tourism'], values: ['zoo', 'aquarium'] },
    // Beaches
    { q: 'beach Israel', keys: ['natural'], values: ['beach'] },
    // Playgrounds
    { q: 'playground Israel', keys: ['leisure'], values: ['playground'] },
  ]
  
  // Search each category
  for (const query of searchQueries) {
    try {
      const url = new URL('https://nominatim.openstreetmap.org/search')
      url.searchParams.set('q', query.q)
      url.searchParams.set('countrycodes', 'il') // Limit to Israel
      url.searchParams.set('format', 'json')
      url.searchParams.set('limit', '25') // Get more results per query
      url.searchParams.set('addressdetails', '1')
      url.searchParams.set('extratags', '1')
      url.searchParams.set('namedetails', '1')
      
      // IMPORTANT: Nominatim requires a proper User-Agent
      // See: https://operations.osmfoundation.org/policies/nominatim/
      const response = await fetch(url.toString(), {
        headers: {
          'User-Agent': 'ActivityPlanner/1.0 (Family Activity Finder for Israel)' // Required by Nominatim
        }
      })
      
      if (!response.ok) {
        console.warn(`Nominatim API error for ${query.q}:`, response.status)
        continue
      }
      
      const data = await response.json()
      
      // Filter to only include places with the right tags
      const filtered = data.filter(place => {
        const tags = place.tags || {}
        return query.keys.some(key => 
          query.values.some(value => tags[key] === value)
        )
      })
      
      allPlaces.push(...filtered)
      
      // Rate limiting: Nominatim asks for max 1 request per second
      await new Promise(resolve => setTimeout(resolve, 1100))
    } catch (error) {
      console.error(`Error searching for ${query.q}:`, error)
    }
  }
  
  // Remove duplicates by OSM ID
  const uniquePlaces = []
  const seenIds = new Set()
  for (const place of allPlaces) {
    const id = `${place.osm_type}_${place.osm_id}`
    if (!seenIds.has(id)) {
      seenIds.add(id)
      uniquePlaces.push(place)
    }
  }
  
  // Limit results
  return uniquePlaces.slice(0, limit)
}

// Search for places near a location
export async function searchPlacesNearLocation(location, radius = 50000, limit = 50) {
  if (!location || !location.coordinates) {
    throw new Error('Location coordinates are required')
  }
  
  const { lat, lng } = location.coordinates
  
  // Convert radius from meters to approximate bounding box
  // Rough conversion: 1 degree latitude ≈ 111km
  const latDelta = radius / 111000
  const lngDelta = radius / (111000 * Math.cos(lat * Math.PI / 180))
  const bbox = `${lng - lngDelta},${lat - latDelta},${lng + lngDelta},${lat + latDelta}`
  
  const allPlaces = []
  
  // Search for different types of places near location
  const searchQueries = [
    'park',
    'museum',
    'zoo',
    'beach',
    'playground',
    'nature reserve',
    'aquarium',
  ]
  
  for (const query of searchQueries) {
    try {
      const url = new URL('https://nominatim.openstreetmap.org/search')
      url.searchParams.set('q', query)
      url.searchParams.set('countrycodes', 'il') // Limit to Israel
      url.searchParams.set('format', 'json')
      url.searchParams.set('limit', '10')
      url.searchParams.set('addressdetails', '1')
      url.searchParams.set('extratags', '1')
      url.searchParams.set('namedetails', '1')
      url.searchParams.set('bounded', '1')
      url.searchParams.set('viewbox', bbox)
      
      const response = await fetch(url.toString(), {
        headers: {
          'User-Agent': 'ActivityPlanner/1.0 (Family Activity Finder for Israel)'
        }
      })
      
      if (!response.ok) {
        console.warn(`Nominatim API error for ${query}:`, response.status)
        continue
      }
      
      const data = await response.json()
      
      // Filter by distance
      const nearby = data.filter(place => {
        const placeLat = parseFloat(place.lat)
        const placeLng = parseFloat(place.lon)
        if (isNaN(placeLat) || isNaN(placeLng)) return false
        
        const distance = calculateDistance(lat, lng, placeLat, placeLng)
        const distanceMeters = distance * 1609.34 // Convert miles to meters
        return distanceMeters <= radius
      })
      
      allPlaces.push(...nearby)
      
      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 1100))
    } catch (error) {
      console.error(`Error searching for ${query}:`, error)
    }
  }
  
  // Remove duplicates
  const uniquePlaces = []
  const seenIds = new Set()
  for (const place of allPlaces) {
    const id = `${place.osm_type}_${place.osm_id}`
    if (!seenIds.has(id)) {
      seenIds.add(id)
      uniquePlaces.push(place)
    }
  }
  
  return uniquePlaces.slice(0, limit)
}

// Fetch activities based on location and convert to app format
export async function fetchActivities(homebase, isIsraelWide, familyMembers, maxTravelTime = 30) {
  try {
    let places = []
    
    if (isIsraelWide) {
      // Search Israel-wide
      places = await searchPlacesInIsrael(100)
    } else if (homebase && homebase.coordinates) {
      // Search near homebase
      // Convert max travel time to radius (rough estimate: 35mph average)
      const maxDistanceMiles = (maxTravelTime / 60) * 35
      const radiusMeters = maxDistanceMiles * 1609.34 // Convert miles to meters
      
      places = await searchPlacesNearLocation(homebase, radiusMeters, 100)
    } else {
      // No location specified - search Israel-wide as default
      places = await searchPlacesInIsrael(100)
    }
    
    // Convert places to activities
    let activities = places.map(place => convertPlaceToActivity(place, homebase))
    
    // Filter by travel time if homebase exists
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
    console.error('Error fetching activities from OpenStreetMap:', error)
    return []
  }
}

// Check if API is available (always true for OpenStreetMap - it's free!)
export function isApiKeyConfigured() {
  return true // OpenStreetMap doesn't require an API key!
}


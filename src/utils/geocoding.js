// Simple geocoding utility for prototype
// In a production app, this would use a real geocoding API like Google Maps or Mapbox

// Common Bay Area city coordinates (for quick lookup)
const bayAreaCoordinates = {
  'oakland': { lat: 37.8044, lng: -122.2712 },
  'san francisco': { lat: 37.7749, lng: -122.4194 },
  'sf': { lat: 37.7749, lng: -122.4194 },
  'berkeley': { lat: 37.8715, lng: -122.2730 },
  'san jose': { lat: 37.3382, lng: -121.8863 },
  'palo alto': { lat: 37.4419, lng: -122.1430 },
  'fremont': { lat: 37.5483, lng: -121.9886 },
  'hayward': { lat: 37.6688, lng: -122.0808 },
  'concord': { lat: 37.9780, lng: -122.0311 },
  'richmond': { lat: 37.9358, lng: -122.3478 },
  'alameda': { lat: 37.7652, lng: -122.2416 },
  'san mateo': { lat: 37.5630, lng: -122.3255 },
  'redwood city': { lat: 37.4852, lng: -122.2364 },
  'mountain view': { lat: 37.3861, lng: -122.0839 },
  'sunnyvale': { lat: 37.3688, lng: -122.0363 },
  'santa clara': { lat: 37.3541, lng: -121.9552 },
  'milpitas': { lat: 37.4283, lng: -121.9066 },
  'union city': { lat: 37.5958, lng: -122.0190 },
  'dublin': { lat: 37.7021, lng: -121.9358 },
  'pleasanton': { lat: 37.6624, lng: -121.8747 },
  'livermore': { lat: 37.6819, lng: -121.7680 },
  'walnut creek': { lat: 37.9101, lng: -122.0652 },
  'san rafael': { lat: 37.9735, lng: -122.5311 },
  'novato': { lat: 38.1074, lng: -122.5697 },
  'petaluma': { lat: 38.2324, lng: -122.6367 },
  'napa': { lat: 38.2975, lng: -122.2869 },
  'vallejo': { lat: 38.1041, lng: -122.2566 },
  'fairfield': { lat: 38.2494, lng: -122.0400 },
}

// Common Israel city coordinates
const israelCoordinates = {
  'tel aviv': { lat: 32.0853, lng: 34.7818 },
  'tel-aviv': { lat: 32.0853, lng: 34.7818 },
  'jerusalem': { lat: 31.7683, lng: 35.2137 },
  'haifa': { lat: 32.7940, lng: 34.9896 },
  'beer sheva': { lat: 31.2530, lng: 34.7915 },
  'beersheba': { lat: 31.2530, lng: 34.7915 },
  'netanya': { lat: 32.3320, lng: 34.8600 },
  'ashdod': { lat: 31.8044, lng: 34.6553 },
  'rishon lezion': { lat: 31.9730, lng: 34.7925 },
  'petah tikva': { lat: 32.0871, lng: 34.8875 },
  'bnei brak': { lat: 32.0807, lng: 34.8338 },
  'holon': { lat: 32.0103, lng: 34.7792 },
  'ramat gan': { lat: 32.0822, lng: 34.8107 },
  'rehovot': { lat: 31.8948, lng: 34.8113 },
  'bat yam': { lat: 32.0132, lng: 34.7480 },
  'ashkelon': { lat: 31.6688, lng: 34.5743 },
  'herzliya': { lat: 32.1663, lng: 34.8433 },
  'kfar saba': { lat: 32.1719, lng: 34.9063 },
  'raanana': { lat: 32.1844, lng: 34.8717 },
  'modiin': { lat: 31.8969, lng: 35.0089 },
  'eilat': { lat: 29.5577, lng: 34.9519 },
  'tiberias': { lat: 32.7959, lng: 35.5310 },
  'safed': { lat: 32.9646, lng: 35.4960 },
  'zichron yaakov': { lat: 32.5700, lng: 34.9500 },
  'nahariya': { lat: 33.0084, lng: 35.0981 },
  'akko': { lat: 32.9199, lng: 35.0825 },
  'acre': { lat: 32.9199, lng: 35.0825 },
  'caesarea': { lat: 32.5190, lng: 34.9045 },
  'dead sea': { lat: 31.5000, lng: 35.5000 },
  'masada': { lat: 31.3156, lng: 35.3536 },
  'golan heights': { lat: 33.0000, lng: 35.7500 },
  'galilee': { lat: 32.8000, lng: 35.5000 },
}

// Combined city coordinates
const cityCoordinates = { ...bayAreaCoordinates, ...israelCoordinates }

// Extract coordinates from address string
export function geocodeAddress(address) {
  if (!address || typeof address !== 'string') {
    return null
  }

  const addressLower = address.toLowerCase().trim()

  // Try to find city in address
  for (const [city, coords] of Object.entries(cityCoordinates)) {
    if (addressLower.includes(city)) {
      return coords
    }
  }

  // Try to parse coordinates if provided directly (e.g., "37.7749, -122.4194")
  const coordMatch = address.match(/(-?\d+\.?\d*),\s*(-?\d+\.?\d*)/)
  if (coordMatch) {
    return {
      lat: parseFloat(coordMatch[1]),
      lng: parseFloat(coordMatch[2])
    }
  }

  // Default to Tel Aviv if no match found (Israel-focused app)
  // Falls back to Oakland if Tel Aviv not available (shouldn't happen)
  return cityCoordinates['tel aviv'] || cityCoordinates['oakland']
}

// Validate coordinates
export function isValidCoordinates(coords) {
  if (!coords || typeof coords !== 'object') {
    return false
  }
  const { lat, lng } = coords
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    lat >= -90 && lat <= 90 &&
    lng >= -180 && lng <= 180
  )
}


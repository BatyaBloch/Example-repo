// Mock activity data for the activity planner
export const mockActivities = [
  {
    id: 1,
    title: "Redwood Regional Park",
    description: "Beautiful hiking trails through redwood forests. Perfect for families with kids. Multiple trail options from easy to moderate difficulty.",
    location: "Redwood Regional Park, Oakland, CA",
    coordinates: { lat: 37.8100, lng: -122.1800 },
    eta: "25 min",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
    ],
    link: "https://www.ebparks.org/parks/redwood",
    tags: ["hike", "nature", "park", "outdoor", "family"],
    ageGroups: ["all", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 2,
    title: "Oakland Zoo",
    description: "Family-friendly zoo with over 850 native and exotic animals. Features a children's zoo, gondola rides, and educational programs.",
    location: "Oakland Zoo, Oakland, CA",
    coordinates: { lat: 37.7500, lng: -122.1500 },
    eta: "20 min",
    images: [
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400"
    ],
    link: "https://www.oaklandzoo.org/",
    tags: ["zoo", "animals", "family", "kids", "educational"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 3,
    title: "Tilden Regional Park",
    description: "Large park with botanical gardens, steam train rides, carousel, and lake. Great for picnics and family outings.",
    location: "Tilden Regional Park, Berkeley, CA",
    coordinates: { lat: 37.9000, lng: -122.2500 },
    eta: "30 min",
    images: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400"
    ],
    link: "https://www.ebparks.org/parks/tilden",
    tags: ["park", "nature", "family", "picnic", "outdoor"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 4,
    title: "Aquarium of the Bay",
    description: "Interactive aquarium featuring local marine life. Walk-through tunnels and touch pools make it engaging for all ages.",
    location: "Aquarium of the Bay, San Francisco, CA",
    coordinates: { lat: 37.8086, lng: -122.4098 },
    eta: "45 min",
    images: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400"
    ],
    link: "https://www.aquariumofthebay.org/",
    tags: ["aquarium", "marine", "educational", "family", "indoor"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 5,
    title: "Mount Diablo State Park",
    description: "Scenic mountain park with hiking trails and panoramic views. Summit Road offers accessible views for all fitness levels.",
    location: "Mount Diablo State Park, CA",
    coordinates: { lat: 37.8816, lng: -121.9142 },
    eta: "40 min",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
    ],
    link: "https://www.parks.ca.gov/?page_id=517",
    tags: ["hike", "mountain", "views", "nature", "outdoor"],
    ageGroups: ["all", "elementary", "teen", "adult"]
  },
  {
    id: 6,
    title: "Children's Discovery Museum",
    description: "Hands-on museum designed for kids to explore science, art, and culture through interactive exhibits.",
    location: "Children's Discovery Museum, San Jose, CA",
    coordinates: { lat: 37.3318, lng: -121.8930 },
    eta: "50 min",
    images: [
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400"
    ],
    link: "https://www.cdm.org/",
    tags: ["museum", "kids", "educational", "indoor", "family"],
    ageGroups: ["toddler", "preschool", "elementary", "teen"]
  },
  {
    id: 7,
    title: "Point Reyes National Seashore",
    description: "Coastal park with beaches, hiking trails, and wildlife viewing. Famous for its lighthouse and elephant seals.",
    location: "Point Reyes National Seashore, CA",
    coordinates: { lat: 38.0694, lng: -122.8069 },
    eta: "1h 15min",
    images: [
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400"
    ],
    link: "https://www.nps.gov/pore/index.htm",
    tags: ["beach", "coast", "hike", "nature", "wildlife"],
    ageGroups: ["all", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 8,
    title: "California Academy of Sciences",
    description: "Natural history museum with planetarium, aquarium, and rainforest exhibit. Great for all ages.",
    location: "California Academy of Sciences, San Francisco, CA",
    coordinates: { lat: 37.7699, lng: -122.4661 },
    eta: "40 min",
    images: [
      "https://images.unsplash.com/photo-1532619675605-1ede6c7edf48?w=400"
    ],
    link: "https://www.calacademy.org/",
    tags: ["museum", "science", "educational", "family", "indoor"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 9,
    title: "Muir Woods National Monument",
    description: "Famous redwood forest with accessible boardwalk trails. Requires advance reservations. Magical experience for families.",
    location: "Muir Woods National Monument, CA",
    coordinates: { lat: 37.8956, lng: -122.5815 },
    eta: "50 min",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"
    ],
    link: "https://www.nps.gov/muwo/index.htm",
    tags: ["hike", "redwood", "nature", "forest", "family"],
    ageGroups: ["all", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 10,
    title: "Golden Gate Park",
    description: "Massive urban park with gardens, museums, playgrounds, and lakes. Something for everyone in the family.",
    location: "Golden Gate Park, San Francisco, CA",
    coordinates: { lat: 37.7694, lng: -122.4862 },
    eta: "35 min",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
    ],
    link: "https://goldengatepark.com/",
    tags: ["park", "urban", "family", "outdoor", "gardens"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 11,
    title: "Masada National Park",
    description: "Historic fortress with stunning desert views. Cable car ride to the top and ancient ruins. Great for families interested in history.",
    location: "Masada National Park, Israel",
    coordinates: { lat: 31.3156, lng: 35.3536 },
    eta: "2h 30min",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
    ],
    link: "https://www.parks.org.il/en/reserve-park/masada-national-park/",
    tags: ["hike", "history", "desert", "nature", "family"],
    ageGroups: ["all", "elementary", "teen", "adult"]
  },
  {
    id: 12,
    title: "Dead Sea",
    description: "Unique salt lake where you can float effortlessly. Mineral-rich mud and therapeutic properties. Unforgettable experience for all ages.",
    location: "Dead Sea, Israel",
    coordinates: { lat: 31.5000, lng: 35.5000 },
    eta: "2h",
    images: [
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400"
    ],
    link: "https://www.deadsea.com/",
    tags: ["beach", "nature", "unique", "family", "outdoor"],
    ageGroups: ["all", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 13,
    title: "Jerusalem Biblical Zoo",
    description: "Family-friendly zoo with biblical animals and modern exhibits. Beautiful setting with playgrounds and picnic areas.",
    location: "Jerusalem Biblical Zoo, Jerusalem, Israel",
    coordinates: { lat: 31.7683, lng: 35.2137 },
    eta: "1h",
    images: [
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400"
    ],
    link: "https://www.jerusalemzoo.org.il/",
    tags: ["zoo", "animals", "family", "kids", "educational"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 14,
    title: "Caesarea National Park",
    description: "Ancient Roman ruins by the sea. Beautiful archaeological site with amphitheater, aqueduct, and beach. Perfect for history lovers.",
    location: "Caesarea National Park, Israel",
    coordinates: { lat: 32.5190, lng: 34.9045 },
    eta: "1h 15min",
    images: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400"
    ],
    link: "https://www.parks.org.il/en/reserve-park/caesarea-national-park/",
    tags: ["history", "beach", "ruins", "family", "outdoor"],
    ageGroups: ["all", "elementary", "teen", "adult"]
  },
  {
    id: 15,
    title: "Rosh Hanikra Grottoes",
    description: "Spectacular sea caves and grottoes carved by waves. Cable car ride down to the grottoes. Breathtaking views of the Mediterranean.",
    location: "Rosh Hanikra, Israel",
    coordinates: { lat: 33.0861, lng: 35.1014 },
    eta: "2h",
    images: [
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400"
    ],
    link: "https://www.rosh-hanikra.com/",
    tags: ["nature", "caves", "coast", "family", "outdoor"],
    ageGroups: ["all", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 16,
    title: "Ein Gedi Nature Reserve",
    description: "Desert oasis with waterfalls, pools, and hiking trails. Wildlife viewing and refreshing swimming spots. Perfect for hot days.",
    location: "Ein Gedi Nature Reserve, Israel",
    coordinates: { lat: 31.4500, lng: 35.3833 },
    eta: "2h 15min",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"
    ],
    link: "https://www.parks.org.il/en/reserve-park/ein-gedi-nature-reserve/",
    tags: ["hike", "nature", "waterfall", "desert", "family"],
    ageGroups: ["all", "elementary", "teen", "adult"]
  },
  {
    id: 17,
    title: "Tel Aviv Beaches",
    description: "Beautiful Mediterranean beaches with playgrounds, restaurants, and water sports. Perfect for families with kids of all ages.",
    location: "Tel Aviv Beaches, Tel Aviv, Israel",
    coordinates: { lat: 32.0853, lng: 34.7818 },
    eta: "45 min",
    images: [
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400"
    ],
    link: "https://www.tel-aviv.gov.il/en/Pages/default.aspx",
    tags: ["beach", "swimming", "family", "outdoor", "urban"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 18,
    title: "Israel Museum",
    description: "World-class museum with Dead Sea Scrolls, archaeology, and art collections. Interactive exhibits for children. Educational and engaging.",
    location: "Israel Museum, Jerusalem, Israel",
    coordinates: { lat: 31.7730, lng: 35.2044 },
    eta: "1h",
    images: [
      "https://images.unsplash.com/photo-1532619675605-1ede6c7edf48?w=400"
    ],
    link: "https://www.imj.org.il/en",
    tags: ["museum", "history", "educational", "family", "indoor"],
    ageGroups: ["all", "elementary", "teen", "adult"]
  },
  {
    id: 19,
    title: "Banias Nature Reserve",
    description: "Lush nature reserve with waterfalls, streams, and ancient ruins. Beautiful hiking trails suitable for families. Cool escape in summer.",
    location: "Banias Nature Reserve, Golan Heights, Israel",
    coordinates: { lat: 33.2500, lng: 35.7000 },
    eta: "2h 30min",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"
    ],
    link: "https://www.parks.org.il/en/reserve-park/banias-nature-reserve/",
    tags: ["hike", "nature", "waterfall", "family", "outdoor"],
    ageGroups: ["all", "preschool", "elementary", "teen", "adult"]
  },
  {
    id: 20,
    title: "Eilat Underwater Observatory",
    description: "Unique aquarium built into the Red Sea. See marine life in their natural habitat. Perfect for families visiting Eilat.",
    location: "Eilat Underwater Observatory, Eilat, Israel",
    coordinates: { lat: 29.5577, lng: 34.9519 },
    eta: "4h",
    images: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400"
    ],
    link: "https://www.coralworld.co.il/en/",
    tags: ["aquarium", "marine", "educational", "family", "indoor"],
    ageGroups: ["all", "toddler", "preschool", "elementary", "teen", "adult"]
  }
]

// Function to calculate distance between two coordinates using Haversine formula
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
// Assumes average driving speed of 35 mph (adjustable based on area)
function distanceToTravelTime(distanceInMiles) {
  const averageSpeedMph = 35
  return (distanceInMiles / averageSpeedMph) * 60 // Convert to minutes
}

import { isActivityAppropriateForFamily, getAgeMatchScore } from '../utils/ageAppropriateness'

// Helper function to check if activity is in Israel (rough check based on coordinates)
function isInIsrael(activity) {
  if (!activity.coordinates) return false
  // Israel roughly spans: lat 29.5-33.5, lng 34.2-35.9
  const { lat, lng } = activity.coordinates
  return lat >= 29.0 && lat <= 34.0 && lng >= 34.0 && lng <= 36.0
}

// Function to get suggestions for today
// - All Israel mode: sorted by relevance (age appropriateness)
// - Nearby mode: sorted by location (distance from homebase)
export function getTodaySuggestions(activities, homebase, familyMembers, isIsraelWide = false, maxTravelTime = 30) {
  
  // Filter activities by age appropriateness first
  let filteredActivities = activities
  if (familyMembers && familyMembers.length > 0) {
    filteredActivities = activities.filter(activity => 
      isActivityAppropriateForFamily(activity, familyMembers)
    )
  }

  // If no appropriate activities found, show all (better than showing nothing)
  if (filteredActivities.length === 0) {
    filteredActivities = activities
  }

  // Filter by location mode (Israel-wide vs near homebase)
  if (isIsraelWide) {
    // Show only Israel activities
    filteredActivities = filteredActivities.filter(activity => isInIsrael(activity))
  }
  
  // ALWAYS apply travel time filtering when homebase exists (regardless of isIsraelWide setting)
  // This ensures suggestions respect the user's distance preference
  // Also calculate distance for sorting purposes
  if (homebase && homebase.coordinates) {
    // Calculate distance and travel time for all activities
    filteredActivities = filteredActivities.map(activity => {
      if (!activity.coordinates) return { ...activity, travelTime: Infinity, distance: Infinity }
      const distance = calculateDistance(
        homebase.coordinates.lat,
        homebase.coordinates.lng,
        activity.coordinates.lat,
        activity.coordinates.lng
      )
      const travelTime = distanceToTravelTime(distance)
      return { ...activity, travelTime, distance }
    }).filter(activity => activity.travelTime <= maxTravelTime)
  } else {
    // No homebase - add placeholder distance values
    filteredActivities = filteredActivities.map(activity => ({
      ...activity,
      travelTime: Infinity,
      distance: Infinity
    }))
  }

  // Calculate age match score for each activity (relevance score)
  const activitiesWithScores = filteredActivities.map(activity => {
    const ageScore = familyMembers && familyMembers.length > 0
      ? getAgeMatchScore(activity, familyMembers)
      : 1

    return { ...activity, relevanceScore: ageScore }
  })

  // Sort based on mode:
  // - All Israel: by relevance (age appropriateness) - best matches first
  // - Nearby: by distance (closest first)
  let sortedActivities
  if (isIsraelWide) {
    // All Israel mode: sort by relevance (age appropriateness)
    sortedActivities = activitiesWithScores.sort((a, b) => b.relevanceScore - a.relevanceScore)
  } else {
    // Nearby mode: sort by distance (closest first)
    sortedActivities = activitiesWithScores.sort((a, b) => {
      // If distances are similar (within 5 miles), prefer higher relevance
      if (Math.abs(a.distance - b.distance) < 5) {
        return b.relevanceScore - a.relevanceScore
      }
      // Otherwise, sort by distance
      return a.distance - b.distance
    })
  }

  // Remove temporary fields and return
  return sortedActivities
    .slice(0, 15)
    .map(({ relevanceScore, travelTime, distance, ...activity }) => activity)
}

// Helper function to check if activity is in Israel (rough check based on coordinates)
function isInIsraelForFilter(activity) {
  if (!activity.coordinates) return false
  // Israel roughly spans: lat 29.5-33.5, lng 34.2-35.9
  const { lat, lng } = activity.coordinates
  return lat >= 29.0 && lat <= 34.0 && lng >= 34.0 && lng <= 36.0
}

// Function to filter activities by search term and optionally by age appropriateness
export function filterActivities(activities, searchTerm, familyMembers, isIsraelWide = false, homebase = null) {
  let filtered = activities
  
  // Filter by location mode first
  if (isIsraelWide) {
    filtered = filtered.filter(activity => isInIsraelForFilter(activity))
  } else if (homebase && homebase.coordinates) {
    // Filter by distance from homebase (within 100 miles)
    filtered = filtered.map(activity => {
      if (!activity.coordinates) return { ...activity, distance: Infinity }
      // Use the same calculateDistance function defined above
      const R = 3959 // Earth's radius in miles
      const dLat = (activity.coordinates.lat - homebase.coordinates.lat) * Math.PI / 180
      const dLng = (activity.coordinates.lng - homebase.coordinates.lng) * Math.PI / 180
      const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(homebase.coordinates.lat * Math.PI / 180) * Math.cos(activity.coordinates.lat * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
      const distance = R * c
      return { ...activity, distance }
    }).filter(activity => activity.distance <= 100)
      .map(({ distance, ...activity }) => activity)
  }
  
  // Filter by search term if provided
  if (searchTerm && searchTerm.trim() !== '') {
    const term = searchTerm.toLowerCase().trim()
    filtered = filtered.filter(activity => {
      const titleMatch = activity.title.toLowerCase().includes(term)
      const descMatch = activity.description.toLowerCase().includes(term)
      const tagMatch = activity.tags.some(tag => tag.toLowerCase().includes(term))
      const locationMatch = activity.location.toLowerCase().includes(term)
      
      return titleMatch || descMatch || tagMatch || locationMatch
    })
  }
  
  // Filter by age appropriateness if family members are provided
  if (familyMembers && familyMembers.length > 0) {
    filtered = filtered.filter(activity => 
      isActivityAppropriateForFamily(activity, familyMembers)
    )
    
    // If no age-appropriate activities found, show all (better than showing nothing)
    if (filtered.length === 0 && searchTerm) {
      // Only show all if there was a search term (user is actively searching)
      const term = searchTerm.toLowerCase().trim()
      filtered = activities.filter(activity => {
        const titleMatch = activity.title.toLowerCase().includes(term)
        const descMatch = activity.description.toLowerCase().includes(term)
        const tagMatch = activity.tags.some(tag => tag.toLowerCase().includes(term))
        const locationMatch = activity.location.toLowerCase().includes(term)
        return titleMatch || descMatch || tagMatch || locationMatch
      })
    }
  }
  
  return filtered
}


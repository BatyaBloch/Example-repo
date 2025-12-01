// Utility functions for localStorage

const FAMILY_MEMBERS_KEY = 'activityPlanner_familyMembers'
const ACTIVITIES_KEY = 'activityPlanner_activities'
const HOMEBASE_KEY = 'activityPlanner_homebase'
const ISRAEL_WIDE_KEY = 'activityPlanner_israelWide'
const MAX_TRAVEL_TIME_KEY = 'activityPlanner_maxTravelTime'
const ONBOARDING_COMPLETE_KEY = 'activityPlanner_onboardingComplete'

export function getFamilyMembers() {
  try {
    const stored = localStorage.getItem(FAMILY_MEMBERS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading family members from localStorage:', error)
    return []
  }
}

export function saveFamilyMembers(members) {
  try {
    localStorage.setItem(FAMILY_MEMBERS_KEY, JSON.stringify(members))
  } catch (error) {
    console.error('Error saving family members to localStorage:', error)
  }
}

export function getActivities() {
  try {
    const stored = localStorage.getItem(ACTIVITIES_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error('Error reading activities from localStorage:', error)
    return null
  }
}

export function saveActivities(activities) {
  try {
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities))
  } catch (error) {
    console.error('Error saving activities to localStorage:', error)
  }
}

export function getHomebase() {
  try {
    const stored = localStorage.getItem(HOMEBASE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error('Error reading homebase from localStorage:', error)
    return null
  }
}

export function saveHomebase(homebase) {
  try {
    localStorage.setItem(HOMEBASE_KEY, JSON.stringify(homebase))
  } catch (error) {
    console.error('Error saving homebase to localStorage:', error)
  }
}

export function getIsraelWide() {
  try {
    const stored = localStorage.getItem(ISRAEL_WIDE_KEY)
    return stored ? JSON.parse(stored) : false // Default to false (near homebase)
  } catch (error) {
    console.error('Error reading israelWide from localStorage:', error)
    return false
  }
}

export function saveIsraelWide(isIsraelWide) {
  try {
    localStorage.setItem(ISRAEL_WIDE_KEY, JSON.stringify(isIsraelWide))
  } catch (error) {
    console.error('Error saving israelWide to localStorage:', error)
  }
}

export function getMaxTravelTime() {
  try {
    const stored = localStorage.getItem(MAX_TRAVEL_TIME_KEY)
    return stored ? JSON.parse(stored) : 30 // Default to 30 minutes
  } catch (error) {
    console.error('Error reading maxTravelTime from localStorage:', error)
    return 30
  }
}

export function saveMaxTravelTime(minutes) {
  try {
    localStorage.setItem(MAX_TRAVEL_TIME_KEY, JSON.stringify(minutes))
  } catch (error) {
    console.error('Error saving maxTravelTime to localStorage:', error)
  }
}

export function isOnboardingComplete() {
  try {
    const stored = localStorage.getItem(ONBOARDING_COMPLETE_KEY)
    return stored ? JSON.parse(stored) : false
  } catch (error) {
    console.error('Error reading onboarding status from localStorage:', error)
    return false
  }
}

export function setOnboardingComplete(complete) {
  try {
    localStorage.setItem(ONBOARDING_COMPLETE_KEY, JSON.stringify(complete))
  } catch (error) {
    console.error('Error saving onboarding status to localStorage:', error)
  }
}

const FOURSQUARE_API_KEY = 'foursquare_api_key'
const GOOGLE_PLACES_API_KEY = 'google_places_api_key'

export function getFoursquareApiKey() {
  try {
    return localStorage.getItem(FOURSQUARE_API_KEY) || null
  } catch (error) {
    console.error('Error reading Foursquare API key from localStorage:', error)
    return null
  }
}

export function saveFoursquareApiKey(apiKey) {
  try {
    if (apiKey && apiKey.trim()) {
      localStorage.setItem(FOURSQUARE_API_KEY, apiKey.trim())
    } else {
      localStorage.removeItem(FOURSQUARE_API_KEY)
    }
  } catch (error) {
    console.error('Error saving Foursquare API key to localStorage:', error)
  }
}

export function getGooglePlacesApiKey() {
  try {
    return localStorage.getItem(GOOGLE_PLACES_API_KEY) || null
  } catch (error) {
    console.error('Error reading Google Places API key from localStorage:', error)
    return null
  }
}

export function saveGooglePlacesApiKey(apiKey) {
  try {
    if (apiKey && apiKey.trim()) {
      localStorage.setItem(GOOGLE_PLACES_API_KEY, apiKey.trim())
    } else {
      localStorage.removeItem(GOOGLE_PLACES_API_KEY)
    }
  } catch (error) {
    console.error('Error saving Google Places API key to localStorage:', error)
  }
}

// Clear all app data (logout/reset)
export function clearAllAppData() {
  try {
    localStorage.removeItem(FAMILY_MEMBERS_KEY)
    localStorage.removeItem(ACTIVITIES_KEY)
    localStorage.removeItem(HOMEBASE_KEY)
    localStorage.removeItem(ISRAEL_WIDE_KEY)
    localStorage.removeItem(MAX_TRAVEL_TIME_KEY)
    localStorage.removeItem(ONBOARDING_COMPLETE_KEY)
    localStorage.removeItem(FOURSQUARE_API_KEY)
    localStorage.removeItem(GOOGLE_PLACES_API_KEY)
    return true
  } catch (error) {
    console.error('Error clearing app data from localStorage:', error)
    return false
  }
}


import { useState, useEffect, useMemo } from 'react'
import './App.css'
import Settings from './components/Settings'
import SearchBar from './components/SearchBar'
import Suggestions from './components/Suggestions'
import ActivityGrid from './components/ActivityGrid'
import Onboarding from './components/Onboarding'
import DebugPanel from './components/DebugPanel'
import { mockActivities, getTodaySuggestions, filterActivities } from './data/mockActivities'
import { getFamilyMembers, saveFamilyMembers, getActivities, saveActivities, getHomebase, saveHomebase, getIsraelWide, saveIsraelWide, getMaxTravelTime, saveMaxTravelTime, isOnboardingComplete, setOnboardingComplete, clearAllAppData } from './utils/localStorage'
import LocationToggle from './components/LocationToggle'
import { fetchActivities as fetchFoursquareActivities, isApiKeyConfigured as isFoursquareConfigured } from './utils/foursquareApi'
import { fetchActivities as fetchOSMActivities, isApiKeyConfigured as isOSMConfigured } from './utils/openstreetmapApi'
import { getActivitiesPhotos, isApiKeyConfigured as isGooglePlacesConfigured } from './utils/googlePlacesApi'

function App() {
  const [familyMembers, setFamilyMembers] = useState([])
  const [activities, setActivities] = useState(mockActivities)
  const [searchTerm, setSearchTerm] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [homebase, setHomebase] = useState(null)
  const [isIsraelWide, setIsIsraelWide] = useState(false)
  const [maxTravelTime, setMaxTravelTime] = useState(30)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [isLoadingActivities, setIsLoadingActivities] = useState(false)
  const [usingRealData, setUsingRealData] = useState(false)
  const [showAllActivities, setShowAllActivities] = useState(false)
  const [showDebugPanel, setShowDebugPanel] = useState(false)

  // Check if onboarding is needed on mount
  useEffect(() => {
    const onboardingComplete = isOnboardingComplete()
    setShowOnboarding(!onboardingComplete)
  }, [])

  // Load data from localStorage on mount
  useEffect(() => {
    const savedMembers = getFamilyMembers()
    if (savedMembers.length > 0) {
      setFamilyMembers(savedMembers)
    }

    const savedActivities = getActivities()
    if (savedActivities) {
      setActivities(savedActivities)
      
      // Skip photo enrichment on mount - do it in background if needed
      // This prevents blocking the initial render
      if (isGooglePlacesConfigured() && savedActivities.length > 0) {
        // Check if any activities are missing Google photos
        const needsPhotos = savedActivities.filter(a => {
          const hasGooglePhotos = a.googlePhotos && a.googlePhotos.length > 0
          const imagesHaveGoogle = a.images && a.images.some(img => img && img.includes('maps.googleapis.com'))
          return !hasGooglePhotos && !imagesHaveGoogle
        })
        
        // Enrich in background (non-blocking)
        if (needsPhotos.length > 0) {
          console.log(`📸 Will enrich ${needsPhotos.length} saved activities with Google Places photos in background...`)
          // Run in background without blocking
          setTimeout(() => {
            getActivitiesPhotos(needsPhotos, 150).then(activitiesWithPhotos => {
              // Merge photos into saved activities
              const updatedActivities = savedActivities.map(activity => {
                const updated = activitiesWithPhotos.find(a => a.id === activity.id)
                if (updated && updated.images && updated.images.length > 0) {
                  return updated
                }
                return activity
              })
              console.log('✅ Updated activities with Google photos')
              setActivities(updatedActivities)
              saveActivities(updatedActivities)
            }).catch(error => {
              console.warn('⚠️ Error enriching saved activities with photos:', error)
            })
          }, 1000) // Start after 1 second, non-blocking
        }
      }
    } else {
      // First time - save mock data
      saveActivities(mockActivities)
    }

    const savedHomebase = getHomebase()
    if (savedHomebase) {
      setHomebase(savedHomebase)
    }

    const savedIsraelWide = getIsraelWide()
    setIsIsraelWide(savedIsraelWide)

    const savedMaxTravelTime = getMaxTravelTime()
    setMaxTravelTime(savedMaxTravelTime)
  }, [])

  // Fetch real activities when location or settings change
  // Uses OpenStreetMap API by default (FREE, no key needed!)
  // Falls back to Foursquare if user has configured it
  useEffect(() => {
    const loadRealActivities = async () => {
      // OpenStreetMap is always available (no API key needed)
      // But we can use Foursquare if user has configured it (better data quality)
      const useFoursquare = isFoursquareConfigured()
      const useOSM = isOSMConfigured() // Always true
      
      if (!useOSM && !useFoursquare) {
        setUsingRealData(false)
        return
      }

      // If no location set, still try to fetch Israel-wide data
      // (OpenStreetMap can work without specific location)

      setIsLoadingActivities(true)
      setUsingRealData(true)

      try {
        let realActivities = []
        
        // Try Foursquare first if configured (better data), otherwise use OpenStreetMap
        if (useFoursquare) {
          try {
            realActivities = await fetchFoursquareActivities(homebase, isIsraelWide, familyMembers, maxTravelTime)
          } catch (error) {
            console.warn('Foursquare API error, falling back to OpenStreetMap:', error)
            // Fall through to OpenStreetMap
          }
        }
        
        // Use OpenStreetMap if Foursquare failed or not configured
        if (realActivities.length === 0 && useOSM) {
          realActivities = await fetchOSMActivities(homebase, isIsraelWide, familyMembers, maxTravelTime)
        }
        
        // Show activities immediately, then fetch photos in background
        if (realActivities && realActivities.length > 0) {
          // Verify images are set before saving
          const activitiesWithValidImages = realActivities.map(activity => {
            // Ensure images array exists
            if (!activity.images || activity.images.length === 0) {
              console.warn(`⚠️ Activity ${activity.title} has no images, keeping original`)
              return activity
            }
            return activity
          })
          
          // Show activities immediately (don't wait for photos)
          setActivities(activitiesWithValidImages)
          saveActivities(activitiesWithValidImages)
          setIsLoadingActivities(false) // Stop loading indicator
          
          // Fetch Google Places photos in background (non-blocking)
          const hasGoogleKey = isGooglePlacesConfigured()
          if (hasGoogleKey) {
            // Run photo fetching in background without blocking UI
            setTimeout(async () => {
              try {
                console.log('📸 Fetching Google Places photos in background...', activitiesWithValidImages.length, 'activities')
                const activitiesWithPhotos = await getActivitiesPhotos(activitiesWithValidImages, 150) // Reduced delay
                
                // Update activities with photos
                setActivities(activitiesWithPhotos)
                saveActivities(activitiesWithPhotos)
                
                const withPhotos = activitiesWithPhotos.filter(a => {
                  const hasGooglePhotos = a.googlePhotos && a.googlePhotos.length > 0
                  const usingGooglePhotos = a.images && a.images.length > 0 && 
                    a.images.some(img => img && img.includes('maps.googleapis.com'))
                  return hasGooglePhotos || usingGooglePhotos
                })
                console.log(`✅ Google Places photos: ${withPhotos.length}/${activitiesWithPhotos.length} activities got photos`)
              } catch (error) {
                console.error('❌ Error fetching Google Places photos:', error)
                // Continue with activities even if photo fetch fails
              }
            }, 100) // Start after 100ms, non-blocking
          } else {
            console.log('ℹ️ Google Places API key not configured. Add it in Settings to get real location photos.')
          }
        } else {
          // No results from API, fall back to mock data
          console.log('No real activities found, using mock data')
          setActivities(mockActivities)
          setUsingRealData(false)
        }
      } catch (error) {
        console.error('Error fetching real activities:', error)
        // On error, fall back to mock data
        setActivities(mockActivities)
        setUsingRealData(false)
      } finally {
        setIsLoadingActivities(false)
      }
    }

    // Minimal delay to avoid fetching on every render
    const timeoutId = setTimeout(loadRealActivities, 50)
    return () => clearTimeout(timeoutId)
  }, [homebase, isIsraelWide, familyMembers, maxTravelTime])

  // Save family members when they change
  useEffect(() => {
    if (familyMembers.length > 0) {
      saveFamilyMembers(familyMembers)
    }
  }, [familyMembers])

  // Filter activities based on search term, age appropriateness, and location mode
  const filteredActivities = useMemo(() => {
    return filterActivities(activities, searchTerm, familyMembers, isIsraelWide, homebase)
  }, [activities, searchTerm, familyMembers, isIsraelWide, homebase])

  // Get suggestions for today (prioritized by relevance within travel time limit)
  const todaySuggestions = useMemo(() => {
    return getTodaySuggestions(activities, homebase, familyMembers, isIsraelWide, maxTravelTime)
  }, [activities, homebase, familyMembers, isIsraelWide, maxTravelTime])

  const handleUpdateFamilyMembers = (members) => {
    setFamilyMembers(members)
    saveFamilyMembers(members)
  }

  const handleUpdateHomebase = (newHomebase) => {
    setHomebase(newHomebase)
    if (newHomebase) {
      saveHomebase(newHomebase)
    } else {
      // Clear homebase from storage
      localStorage.removeItem('activityPlanner_homebase')
    }
  }

  const handleToggleIsraelWide = (value) => {
    setIsIsraelWide(value)
    saveIsraelWide(value)
  }

  const handleUpdateMaxTravelTime = (minutes) => {
    setMaxTravelTime(minutes)
    saveMaxTravelTime(minutes)
  }

  const handleOnboardingComplete = (data) => {
    // Save all onboarding data
    if (data.familyMembers && data.familyMembers.length > 0) {
      setFamilyMembers(data.familyMembers)
      saveFamilyMembers(data.familyMembers)
    }

    if (data.homebase) {
      setHomebase(data.homebase)
      saveHomebase(data.homebase)
    }

    setMaxTravelTime(data.maxTravelTime)
    saveMaxTravelTime(data.maxTravelTime)

    // Mark onboarding as complete
    setOnboardingComplete(true)
    setShowOnboarding(false)
  }

  const handleLogout = () => {
    // Clear all app data
    clearAllAppData()
    
    // Reset all state
    setFamilyMembers([])
    setActivities(mockActivities)
    setHomebase(null)
    setIsIsraelWide(false)
    setMaxTravelTime(30)
    setSearchTerm('')
    setUsingRealData(false)
    
    // Show onboarding again
    setOnboardingComplete(false)
    setShowOnboarding(true)
  }

  // Show onboarding if needed
  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Activity Planner</h1>
          <p className="subtitle">Find activities for your family</p>
          <div style={{ position: 'absolute', top: '0.5rem', right: '0', display: 'flex', gap: '0.5rem' }}>
            <button 
              className="button button-settings" 
              onClick={() => setShowSettings(true)}
              title="Settings"
            >
              ⚙️
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {familyMembers.length === 0 && (
          <div className="welcome-message">
            <p>Add family members in Settings to get personalized suggestions</p>
          </div>
        )}

        {isLoadingActivities && (
          <div className="loading-message" style={{ 
            padding: '16px', 
            textAlign: 'center', 
            color: '#666',
            fontStyle: 'italic'
          }}>
            Loading real activities...
          </div>
        )}

        {usingRealData && !isLoadingActivities && (
          <div className="data-source-indicator" style={{ 
            padding: '8px 16px', 
            backgroundColor: '#e8f5e9', 
            color: '#2e7d32',
            fontSize: '14px',
            textAlign: 'center',
            borderRadius: '4px',
            marginBottom: '16px'
          }}>
            ✓ Showing real activities from {isFoursquareConfigured() ? 'Foursquare' : 'OpenStreetMap'} (FREE)
          </div>
        )}

        <LocationToggle 
          isIsraelWide={isIsraelWide}
          onToggle={handleToggleIsraelWide}
        />

        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={(term) => {
            setSearchTerm(term)
            // Reset showAllActivities when search term changes
            setShowAllActivities(false)
          }}
        />

        {searchTerm === '' && (
          <Suggestions 
            suggestions={todaySuggestions}
            onShowMore={() => setShowAllActivities(true)}
          />
        )}

        <div className="activities-section">
          {searchTerm && (
            <h2 className="section-title">
              {filteredActivities.length > 0 
                ? `Found ${filteredActivities.length} ${filteredActivities.length === 1 ? 'activity' : 'activities'}`
                : 'No activities found'
              }
            </h2>
          )}
          {(searchTerm || showAllActivities) && (
            <ActivityGrid activities={filteredActivities} />
          )}
        </div>
      </main>

      {showSettings && (
        <Settings
          familyMembers={familyMembers}
          homebase={homebase}
          maxTravelTime={maxTravelTime}
          onUpdateFamilyMembers={handleUpdateFamilyMembers}
          onUpdateHomebase={handleUpdateHomebase}
          onUpdateMaxTravelTime={handleUpdateMaxTravelTime}
          onClose={() => setShowSettings(false)}
          onLogout={handleLogout}
        />
      )}

      {showDebugPanel && (
        <DebugPanel
          activities={activities}
          onClose={() => setShowDebugPanel(false)}
        />
      )}
    </div>
  )
}

export default App

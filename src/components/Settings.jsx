import { useState, useEffect } from 'react'
import './Settings.css'
import { geocodeAddress } from '../utils/geocoding'
import { getFoursquareApiKey, saveFoursquareApiKey, getGooglePlacesApiKey, saveGooglePlacesApiKey } from '../utils/localStorage'
import { isApiKeyConfigured } from '../utils/foursquareApi'
import { isApiKeyConfigured as isGooglePlacesConfigured } from '../utils/googlePlacesApi'

function Settings({ familyMembers, homebase, maxTravelTime, onUpdateFamilyMembers, onUpdateHomebase, onUpdateMaxTravelTime, onClose, onLogout }) {
  const [members, setMembers] = useState(familyMembers || [])
  const [homebaseAddress, setHomebaseAddress] = useState(homebase?.address || '')
  const [travelTime, setTravelTime] = useState(maxTravelTime || 30)
  const [apiKey, setApiKey] = useState('')
  const [showApiKey, setShowApiKey] = useState(false)
  const [googleApiKey, setGoogleApiKey] = useState('')
  const [showGoogleApiKey, setShowGoogleApiKey] = useState(false)

  useEffect(() => {
    // Ensure all members have age field (for backward compatibility)
    const membersWithAge = (familyMembers || []).map(m => ({
      ...m,
      age: m.age !== undefined ? m.age : ''
    }))
    setMembers(membersWithAge)
  }, [familyMembers])

  useEffect(() => {
    setHomebaseAddress(homebase?.address || '')
  }, [homebase])

  useEffect(() => {
    setTravelTime(maxTravelTime || 30)
  }, [maxTravelTime])

  useEffect(() => {
    // Load Foursquare API key (masked for security)
    const savedKey = getFoursquareApiKey()
    if (savedKey) {
      // Show masked version: show first 4 and last 4 characters
      const masked = savedKey.length > 8 
        ? `${savedKey.substring(0, 4)}${'•'.repeat(savedKey.length - 8)}${savedKey.substring(savedKey.length - 4)}`
        : '•'.repeat(savedKey.length)
      setApiKey(masked)
    }
    
    // Load Google Places API key (masked for security)
    const savedGoogleKey = getGooglePlacesApiKey()
    if (savedGoogleKey) {
      const masked = savedGoogleKey.length > 8 
        ? `${savedGoogleKey.substring(0, 4)}${'•'.repeat(savedGoogleKey.length - 8)}${savedGoogleKey.substring(savedGoogleKey.length - 4)}`
        : '•'.repeat(savedGoogleKey.length)
      setGoogleApiKey(masked)
    }
  }, [])

  const handleAddMember = () => {
    const newMember = { id: Date.now(), name: '', age: '' }
    setMembers([...members, newMember])
  }

  const handleUpdateMember = (id, field, value) => {
    setMembers(members.map(m => m.id === id ? { ...m, [field]: value } : m))
  }

  const handleRemoveMember = (id) => {
    setMembers(members.filter(m => m.id !== id))
  }

  const handleSave = () => {
    // Filter out empty names and convert age to number
    const validMembers = members
      .filter(m => m.name.trim() !== '')
      .map(m => ({
        ...m,
        age: m.age ? parseInt(m.age, 10) : null
      }))
    onUpdateFamilyMembers(validMembers)
    
    // Handle homebase
    if (homebaseAddress.trim()) {
      const coordinates = geocodeAddress(homebaseAddress)
      onUpdateHomebase({
        address: homebaseAddress.trim(),
        coordinates
      })
    } else {
      onUpdateHomebase(null)
    }
    
    // Handle max travel time
    onUpdateMaxTravelTime(travelTime)
    
    // Handle Foursquare API key (only save if user is editing it)
    if (showApiKey && apiKey && !apiKey.includes('•')) {
      saveFoursquareApiKey(apiKey)
    }
    
    // Handle Google Places API key (only save if user is editing it)
    if (showGoogleApiKey && googleApiKey && !googleApiKey.includes('•')) {
      saveGooglePlacesApiKey(googleApiKey)
    }
    
    onClose()
  }

  const handleApiKeyToggle = () => {
    if (!showApiKey) {
      // User wants to edit - show actual key or empty field
      const savedKey = getFoursquareApiKey()
      setApiKey(savedKey || '')
    } else {
      // User wants to cancel - restore masked version
      const savedKey = getFoursquareApiKey()
      if (savedKey) {
        const masked = savedKey.length > 8 
          ? `${savedKey.substring(0, 4)}${'•'.repeat(savedKey.length - 8)}${savedKey.substring(savedKey.length - 4)}`
          : '•'.repeat(savedKey.length)
        setApiKey(masked)
      } else {
        setApiKey('')
      }
    }
    setShowApiKey(!showApiKey)
  }

  const handleGoogleApiKeyToggle = () => {
    if (!showGoogleApiKey) {
      // User wants to edit - show actual key or empty field
      const savedKey = getGooglePlacesApiKey()
      setGoogleApiKey(savedKey || '')
    } else {
      // User wants to cancel - restore masked version
      const savedKey = getGooglePlacesApiKey()
      if (savedKey) {
        const masked = savedKey.length > 8 
          ? `${savedKey.substring(0, 4)}${'•'.repeat(savedKey.length - 8)}${savedKey.substring(savedKey.length - 4)}`
          : '•'.repeat(savedKey.length)
        setGoogleApiKey(masked)
      } else {
        setGoogleApiKey('')
      }
    }
    setShowGoogleApiKey(!showGoogleApiKey)
  }

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out? This will clear all your data (family members, location, settings) and reset the app.')) {
      if (onLogout) {
        onLogout()
      }
      onClose()
    }
  }

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-button" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="settings-content">
          <div className="settings-section">
            <div className="section-header">
              <h3>Family Members</h3>
              <p className="section-description">Add family members and their ages for personalized suggestions.</p>
            </div>
            
            <div className="members-list">
              {members.map((member) => (
                <div key={member.id} className="member-item">
                  <input
                    type="text"
                    value={member.name || ''}
                    onChange={(e) => handleUpdateMember(member.id, 'name', e.target.value)}
                    placeholder="Name"
                    className="member-input member-name-input"
                  />
                  <input
                    type="number"
                    value={member.age || ''}
                    onChange={(e) => handleUpdateMember(member.id, 'age', e.target.value)}
                    placeholder="Age"
                    className="member-input member-age-input"
                    min="0"
                    max="120"
                  />
                  <button
                    className="remove-button"
                    onClick={() => handleRemoveMember(member.id)}
                    aria-label="Remove member"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            
            <button className="add-member-button" onClick={handleAddMember}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>Add Family Member</span>
            </button>
          </div>

          <div className="settings-section">
            <div className="section-header">
              <h3 className="section-title-with-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 9C9.10457 9 10 8.10457 10 7C10 5.89543 9.10457 5 8 5C6.89543 5 6 5.89543 6 7C6 8.10457 6.89543 9 8 9Z" fill="currentColor"/>
                  <path d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2ZM8 12.5C5.51472 12.5 3.5 10.4853 3.5 8C3.5 5.51472 5.51472 3.5 8 3.5C10.4853 3.5 12.5 5.51472 12.5 8C12.5 10.4853 10.4853 12.5 8 12.5Z" fill="currentColor"/>
                </svg>
                Homebase Address
              </h3>
              <p className="section-description">Activities near this location will be prioritized.</p>
            </div>
            <input
              type="text"
              value={homebaseAddress}
              onChange={(e) => setHomebaseAddress(e.target.value)}
              placeholder="Enter address"
              className="homebase-input"
            />
            <p className="input-hint">Tip: Enter a city (e.g., "Oakland, CA") or full address</p>
          </div>

          <div className="settings-section">
            <div className="section-header">
              <h3 className="section-title-with-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 4V8L10.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Preferred Distance
              </h3>
              <p className="section-description">Set the maximum travel time from your homebase for suggestions. Activities within this time will be shown, ordered by relevance to your family.</p>
            </div>
            <div className="travel-time-wrapper">
              <div 
                className="travel-time-slider-container"
                style={{ '--slider-value': travelTime }}
              >
                <input
                  type="range"
                  min="15"
                  max="120"
                  step="5"
                  value={travelTime}
                  onChange={(e) => setTravelTime(parseInt(e.target.value, 10))}
                  className="travel-time-slider"
                />
              </div>
              <div className="travel-time-display">
                {travelTime} minutes
              </div>
            </div>
          </div>

          <div className="settings-section">
            <div className="section-header">
              <h3 className="section-title-with-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 6V10M6 8H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Foursquare API Key (Optional)
              </h3>
              <p className="section-description">
                Get real activity results from Foursquare Places API. 
                <a href="https://developer.foursquare.com/docs/getting-started" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '4px', color: 'inherit', textDecoration: 'underline' }}>
                  Get your free API key here
                </a>
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter Foursquare API key"
                className="homebase-input"
                style={{ flex: 1 }}
                disabled={!showApiKey && isApiKeyConfigured()}
              />
              <button
                type="button"
                onClick={handleApiKeyToggle}
                className="button"
                style={{ padding: '8px 16px', whiteSpace: 'nowrap' }}
              >
                {showApiKey ? 'Cancel' : isApiKeyConfigured() ? 'Edit' : 'Add Key'}
              </button>
            </div>
            {isApiKeyConfigured() && !showApiKey && (
              <p className="input-hint" style={{ color: 'green', marginTop: '4px' }}>
                ✓ API key configured - Real results enabled
              </p>
            )}
            {!isApiKeyConfigured() && (
              <p className="input-hint" style={{ marginTop: '4px' }}>
                Without an API key, the app will use sample activities. Adding a key enables real location-based results.
              </p>
            )}
          </div>

          <div className="settings-section">
            <div className="section-header">
              <h3 className="section-title-with-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 6V10M6 8H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Google Places API Key (Optional)
              </h3>
              <p className="section-description">
                Get real photos of locations from Google Places API. 
                <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '4px', color: 'inherit', textDecoration: 'underline' }}>
                  Get your free API key here
                </a>
                {' '}(Free tier: $200/month credit)
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type={showGoogleApiKey ? 'text' : 'password'}
                value={googleApiKey}
                onChange={(e) => setGoogleApiKey(e.target.value)}
                placeholder="Enter Google Places API key"
                className="homebase-input"
                style={{ flex: 1 }}
                disabled={!showGoogleApiKey && isGooglePlacesConfigured()}
              />
              <button
                type="button"
                onClick={handleGoogleApiKeyToggle}
                className="button"
                style={{ padding: '8px 16px', whiteSpace: 'nowrap' }}
              >
                {showGoogleApiKey ? 'Cancel' : isGooglePlacesConfigured() ? 'Edit' : 'Add Key'}
              </button>
            </div>
            {isGooglePlacesConfigured() && !showGoogleApiKey && (
              <p className="input-hint" style={{ color: 'green', marginTop: '4px' }}>
                ✓ API key configured - Real photos enabled
              </p>
            )}
            {!isGooglePlacesConfigured() && (
              <p className="input-hint" style={{ marginTop: '4px' }}>
                Without an API key, the app will use placeholder images. Adding a key enables real location photos.
              </p>
            )}
          </div>
        </div>
        
        <div className="settings-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <button 
              className="button" 
              onClick={handleLogout}
              style={{ 
                padding: '10px 20px',
                backgroundColor: 'transparent',
                color: '#dc3545',
                border: '1px solid #dc3545',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Log Out
            </button>
            <button className="save-button" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings


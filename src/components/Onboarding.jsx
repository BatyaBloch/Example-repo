import { useState } from 'react'
import './Onboarding.css'
import { geocodeAddress } from '../utils/geocoding'

function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1)
  const [familyMembers, setFamilyMembers] = useState([{ id: Date.now(), name: '', age: '' }])
  const [homebaseAddress, setHomebaseAddress] = useState('')
  const [maxTravelTime, setMaxTravelTime] = useState(30)

  const handleAddMember = () => {
    setFamilyMembers([...familyMembers, { id: Date.now(), name: '', age: '' }])
  }

  const handleUpdateMember = (id, field, value) => {
    setFamilyMembers(familyMembers.map(m => m.id === id ? { ...m, [field]: value } : m))
  }

  const handleRemoveMember = (id) => {
    if (familyMembers.length > 1) {
      setFamilyMembers(familyMembers.filter(m => m.id !== id))
    }
  }

  const handleNext = () => {
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else if (step === 3) {
      // Complete onboarding - all fields are optional
      const validMembers = familyMembers
        .filter(m => m.name.trim() !== '')
        .map(m => ({
          ...m,
          age: m.age ? parseInt(m.age, 10) : null
        }))

      const homebase = homebaseAddress.trim() ? {
        address: homebaseAddress.trim(),
        coordinates: geocodeAddress(homebaseAddress.trim())
      } : null

      onComplete({
        familyMembers: validMembers,
        homebase,
        maxTravelTime
      })
    }
  }

  const handleSkip = () => {
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else {
      // Complete with minimal data
      onComplete({
        familyMembers: [],
        homebase: null,
        maxTravelTime: 30
      })
    }
  }

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-container">
        <div className="onboarding-progress">
          <div className="progress-steps">
            <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-label">Family</div>
            </div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-label">Location</div>
            </div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-label">Preferences</div>
            </div>
          </div>
        </div>

        <div className="onboarding-content">
          {step === 1 && (
            <div className="onboarding-step">
              <h2>Who's coming?</h2>
              <p className="step-description">
                Add names and ages to get personalized suggestions.
              </p>
              <div className="members-list">
                {familyMembers.map((member) => (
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
                    {familyMembers.length > 1 && (
                      <button
                        className="remove-button"
                        onClick={() => handleRemoveMember(member.id)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button className="button button-secondary add-member-button" onClick={handleAddMember}>
                + Add member
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="onboarding-step">
              <h2>Your location</h2>
              <p className="step-description">
                Help us find activities nearby. City or address works.
              </p>
              <input
                type="text"
                value={homebaseAddress}
                onChange={(e) => setHomebaseAddress(e.target.value)}
                placeholder="e.g., Modiin, Israel"
                className="homebase-input"
              />
            </div>
          )}

          {step === 3 && (
            <div className="onboarding-step">
              <h2>Travel distance</h2>
              <p className="step-description">
                We'll prioritize activities within your travel time.
              </p>
              <div className="travel-time-wrapper">
                <div 
                  className="travel-time-slider-container"
                  style={{ '--slider-value': maxTravelTime }}
                >
                  <input
                    type="range"
                    min="15"
                    max="120"
                    step="5"
                    value={maxTravelTime}
                    onChange={(e) => setMaxTravelTime(parseInt(e.target.value, 10))}
                    className="travel-time-slider"
                  />
                </div>
                <div className="travel-time-display">
                  {maxTravelTime} minutes
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="onboarding-footer">
          <button className="button button-secondary" onClick={handleSkip}>
            Skip
          </button>
          <button className="button button-primary" onClick={handleNext}>
            {step === 3 ? 'Get Started!' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding


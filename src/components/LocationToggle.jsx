import './LocationToggle.css'

function LocationToggle({ isIsraelWide, onToggle }) {
  return (
    <div className="location-toggle-container">
      <div className="location-toggle">
        <button
          className={`toggle-option ${!isIsraelWide ? 'active' : ''}`}
          onClick={() => onToggle(false)}
        >
          <span className="toggle-icon">📍</span>
          <span className="toggle-label">Nearby</span>
        </button>
        <button
          className={`toggle-option ${isIsraelWide ? 'active' : ''}`}
          onClick={() => onToggle(true)}
        >
          <span className="toggle-icon">🇮🇱</span>
          <span className="toggle-label">All Israel</span>
        </button>
      </div>
    </div>
  )
}

export default LocationToggle


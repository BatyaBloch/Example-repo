import './ActivityCard.css'

// Helper function to get appropriate image based on activity type
function getActivityImage(activity) {
  // First, check if the activity already has images in its images array
  if (activity.images && activity.images.length > 0) {
    return activity.images[0]
  }
  
  // Determine activity type from tags and title
  const tags = activity.tags || []
  const tagsLower = tags.map(tag => tag.toLowerCase())
  const titleLower = (activity.title || '').toLowerCase()
  const descriptionLower = (activity.description || '').toLowerCase()
  
  // Check for nature reserves and nature walks (more specific than general parks)
  const isNatureReserve = tagsLower.some(tag => 
    tag.includes('reserve') || 
    tag.includes('reservation') ||
    tag.includes('wildlife') ||
    tag.includes('conservation')
  ) || titleLower.includes('reserve') || 
     titleLower.includes('reservation') ||
     descriptionLower.includes('nature reserve') ||
     descriptionLower.includes('wildlife')
  
  // Check for museum activities
  const isMuseum = tagsLower.some(tag => 
    tag.includes('museum') || 
    tag.includes('gallery') || 
    tag.includes('exhibit')
  ) || titleLower.includes('museum') || 
     titleLower.includes('gallery') ||
     titleLower.includes('exhibit')
  
  // Check for zoo activities
  const isZoo = tagsLower.some(tag => 
    tag.includes('zoo') || 
    tag.includes('animal')
  ) || titleLower.includes('zoo')
  
  // Check for aquarium activities
  const isAquarium = tagsLower.some(tag => 
    tag.includes('aquarium') || 
    tag.includes('marine')
  ) || titleLower.includes('aquarium')
  
  // Check for beach activities
  const isBeach = tagsLower.some(tag => 
    tag.includes('beach') || 
    tag.includes('coast') ||
    tag.includes('seashore')
  ) || titleLower.includes('beach') || 
     titleLower.includes('coast')
  
  // Check for hiking/trail activities
  const isHike = tagsLower.some(tag => 
    tag.includes('hike') || 
    tag.includes('trail') || 
    tag.includes('mountain') ||
    tag.includes('hiking')
  ) || titleLower.includes('hike') || 
     titleLower.includes('trail') || 
     titleLower.includes('mountain') ||
     titleLower.includes('hiking')
  
  // Check for park activities (general parks, not nature reserves)
  const isPark = tagsLower.some(tag => 
    tag.includes('park')
  ) || titleLower.includes('park')
  
  // Return category-specific images based on activity type
  // Check in order of specificity (most specific first)
  if (isNatureReserve) {
    // Nature reserves get nature walk images
    return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'
  }
  
  if (isMuseum) {
    // Museums get museum-related images
    return 'https://images.unsplash.com/photo-1532619675605-1ede6c7edf48?w=400'
  }
  
  if (isZoo) {
    return 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400'
  }
  
  if (isAquarium) {
    return 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400'
  }
  
  if (isBeach) {
    return 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400'
  }
  
  if (isHike) {
    return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'
  }
  
  if (isPark) {
    // General parks get nature/park images
    return 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'
  }
  
  // Default placeholder for other activities
  return 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'
}

function ActivityCard({ activity }) {
  const handleWazeClick = (e) => {
    e.stopPropagation()
    // Open Waze with the location
    const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(activity.location)}`
    window.open(wazeUrl, '_blank')
  }

  const handleLinkClick = (e) => {
    e.stopPropagation()
    if (activity.link) {
      window.open(activity.link, '_blank')
    }
  }

  // Timer icon SVG
  const TimerIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 2C5.24 2 3 4.24 3 7C3 9.76 5.24 12 8 12C10.76 12 13 9.76 13 7C13 4.24 10.76 2 8 2ZM8 11C5.79 11 4 9.21 4 7C4 4.79 5.79 3 8 3C10.21 3 12 4.79 12 7C12 9.21 10.21 11 8 11ZM7.5 4.5V7.5L10 9L10.5 8.5L8.5 7V4.5H7.5Z" fill="#7a7c81"/>
    </svg>
  )

  // Location icon SVG
  const LocationIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 0C5.24 0 3 2.24 3 5C3 8.5 8 16 8 16C8 16 13 8.5 13 5C13 2.24 10.76 0 8 0ZM8 7C6.9 7 6 6.1 6 5C6 3.9 6.9 3 8 3C9.1 3 10 3.9 10 5C10 6.1 9.1 7 8 7Z" fill="#7a7c81"/>
    </svg>
  )

  const imageUrl = getActivityImage(activity)

  return (
    <div className="activity-card">
      <div className="activity-image-container">
        <img
          src={imageUrl}
          alt={activity.title}
          className="activity-image"
          onError={(e) => {
            // Fallback to placeholder if image fails to load
            e.target.src = 'https://via.placeholder.com/400x300?text=Activity+Image'
          }}
        />
      </div>
      
      <div className="activity-content">
        <div className="activity-title-container">
          <h3 className="activity-title">{activity.title}</h3>
          {activity.location && (
            <p className="activity-location-subtitle">{activity.location}</p>
          )}
        </div>
        
        <div className="activity-details-container">
          {activity.eta && (
            <div className="activity-eta">
              <TimerIcon />
              <span>{activity.eta}</span>
            </div>
          )}
          
          {activity.location && (
            <div className="activity-location-detail">
              <LocationIcon />
              <span>{activity.location}</span>
            </div>
          )}
        </div>
        
        <div className="activity-actions">
          {activity.link && (
            <button 
              className="button button-secondary" 
              onClick={handleLinkClick}
            >
              More Info
            </button>
          )}
          {activity.location && (
            <button 
              className="button button-waze" 
              onClick={handleWazeClick}
            >
              Open Waze
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ActivityCard


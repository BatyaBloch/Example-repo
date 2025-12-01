import { useState } from 'react'
import ActivityCard from './ActivityCard'
import './Suggestions.css'

function Suggestions({ suggestions, onSuggestionClick, onShowMore }) {
  const [showAll, setShowAll] = useState(false)

  if (!suggestions || suggestions.length === 0) {
    return null
  }

  // Remove duplicates by id to prevent showing the same activity twice
  const uniqueSuggestions = suggestions.filter((activity, index, self) =>
    index === self.findIndex(a => a.id === activity.id)
  )

  // Show first 4 initially, or all if showAll is true
  const displayedSuggestions = showAll ? uniqueSuggestions : uniqueSuggestions.slice(0, 4)
  const hasMore = uniqueSuggestions.length > 4

  return (
    <div className="suggestions-section">
      <h2 className="suggestions-title">Suggestions</h2>
      <div className="suggestions-grid">
        {displayedSuggestions.map((activity) => (
          <div 
            key={activity.id} 
            className="suggestion-card-wrapper"
            onClick={() => onSuggestionClick && onSuggestionClick(activity)}
          >
            <ActivityCard activity={activity} />
          </div>
        ))}
      </div>
      {hasMore && !showAll && (
        <div className="see-more-container">
          <button 
            className="button button-see-more"
            onClick={() => {
              setShowAll(true)
              // Show the ActivityGrid below when "Show More" is clicked
              if (onShowMore) {
                onShowMore()
              }
            }}
          >
            Show More ({uniqueSuggestions.length - 4} more)
          </button>
        </div>
      )}
      {showAll && hasMore && (
        <div className="see-more-container">
          <button 
            className="button button-see-less"
            onClick={() => setShowAll(false)}
          >
            Show Less
          </button>
        </div>
      )}
    </div>
  )
}

export default Suggestions


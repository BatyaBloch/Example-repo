import ActivityCard from './ActivityCard'
import './ActivityGrid.css'

function ActivityGrid({ activities }) {
  if (!activities || activities.length === 0) {
    return (
      <div className="empty-state">
        <p>No activities found. Try a different search term!</p>
      </div>
    )
  }

  return (
    <div className="activity-grid">
      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </div>
  )
}

export default ActivityGrid


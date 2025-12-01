// Utility functions for age-appropriate activity filtering

// Age groups: all, toddler (0-3), preschool (4-5), elementary (6-11), teen (12-17), adult (18+)
export function getAgeGroup(age) {
  if (age === null || age === undefined) return 'all'
  if (age < 4) return 'toddler'
  if (age < 6) return 'preschool'
  if (age < 12) return 'elementary'
  if (age < 18) return 'teen'
  return 'adult'
}

// Check if an activity is appropriate for a given age
export function isActivityAppropriateForAge(activity, age) {
  if (!activity.ageGroups || activity.ageGroups.length === 0) {
    // If no age groups specified, assume it's for all ages
    return true
  }

  if (activity.ageGroups.includes('all')) {
    return true
  }

  const ageGroup = getAgeGroup(age)
  return activity.ageGroups.includes(ageGroup)
}

// Check if an activity is appropriate for a family (at least one member can enjoy it)
export function isActivityAppropriateForFamily(activity, familyMembers) {
  if (!familyMembers || familyMembers.length === 0) {
    return true // No family members means show all activities
  }

  // If activity is for all ages, it's appropriate
  if (activity.ageGroups && activity.ageGroups.includes('all')) {
    return true
  }

  // Check if at least one family member's age is appropriate
  return familyMembers.some(member => {
    if (member.age === null || member.age === undefined) {
      return true // If age not specified, assume appropriate
    }
    return isActivityAppropriateForAge(activity, member.age)
  })
}

// Get the best age match score for prioritizing activities
// Higher score = better match for the family
export function getAgeMatchScore(activity, familyMembers) {
  if (!familyMembers || familyMembers.length === 0) {
    return 1 // No family members means neutral score
  }

  if (activity.ageGroups && activity.ageGroups.includes('all')) {
    return 1 // All ages activities get full score
  }

  // Count how many family members this activity is appropriate for
  const appropriateCount = familyMembers.filter(member => {
    if (member.age === null || member.age === undefined) {
      return true
    }
    return isActivityAppropriateForAge(activity, member.age)
  }).length

  // Return a score between 0 and 1 based on how many members it's appropriate for
  return appropriateCount / familyMembers.length
}


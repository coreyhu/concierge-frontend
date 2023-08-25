'use client'
import { ActivityBlockType } from '@/types/itinerary'
import { useState } from 'react'
import PlaceSearchResults from './place-search-results'
import ActivitySelector from './activity-selector'

export default function ActivtiesComponent({
  plan,
}: {
  plan: ActivityBlockType[]
}) {
  const [selectedActivityIdx, setSelectedActivityIdx] = useState(0)

  const activity = plan[selectedActivityIdx]

  if (!plan || plan.length === 0) {
    return <div>Loading...</div>
  }

  return (
    <div className="flex flex-wrap gap-x-8 gap-y-4 lg:flex-row">
      <ActivitySelector
        plan={plan}
        selectedActivityIdx={selectedActivityIdx}
        setSelectedActivityIdx={setSelectedActivityIdx}
      />
      <div className="flex-1 lg:max-w-2xl">
        <PlaceSearchResults activityBlock={activity} />
      </div>
    </div>
  )
}

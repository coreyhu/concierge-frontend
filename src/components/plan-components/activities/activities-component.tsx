'use client'
import { ActivityBlockType } from '@/types/itinerary'
import { useState } from 'react'
import PlaceSearchResults from './place-search-results'
import ActivitySelector from './activity-selector'

export default function ActivtiesComponent({
  plan,
  searchLat,
  searchLng,
  searchRadius = 100000,
}: {
  plan: ActivityBlockType[]
  searchLat: number
  searchLng: number
  searchRadius: number
}) {
  const [selectedActivityIdx, setSelectedActivityIdx] = useState(0)

  const activity = plan[selectedActivityIdx]

  if (!plan || plan.length === 0 || !activity || !searchLat || !searchLng) {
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
        <PlaceSearchResults
          activityBlock={activity}
          startingLat={searchLat}
          startingLng={searchLng}
          searchRadius={searchRadius}
        />
      </div>
    </div>
  )
}

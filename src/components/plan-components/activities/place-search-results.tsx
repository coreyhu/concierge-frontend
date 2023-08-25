'use client'
import { ActivityBlockType } from '@/types/itinerary'
import { renderStartEndTime } from '@/utils/itinerary-utils'

export default function PlaceSearchResults({
  activityBlock,
}: {
  activityBlock: ActivityBlockType
}) {
  return (
    <div>
      <p>{activityBlock.name}</p>
      <p>{activityBlock.reasoning}</p>
      <p>
        {renderStartEndTime(activityBlock.startTime, activityBlock.endTime)}
      </p>
    </div>
  )
}

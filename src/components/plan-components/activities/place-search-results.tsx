'use client'
import { PlaceMsg } from '@/protobuf/session_pb'
import { ActivityBlockType } from '@/types/itinerary'
import { renderStartEndTime } from '@/utils/itinerary-utils'
import { getPlace } from '@/utils/place-utils'
import { useEffect, useState } from 'react'

export default function PlaceSearchResults({
  activityBlock,
  startingLat,
  startingLng,
  searchRadius,
}: {
  activityBlock: ActivityBlockType
  startingLat: number
  startingLng: number
  searchRadius: number
}) {
  const [places, setPlaces] = useState<PlaceMsg.AsObject[]>([])
  useEffect(() => {
    if (!activityBlock || !startingLat || !startingLng) {
      return
    }
    const helper = async () => {
      const placeResults = await getPlace(
        activityBlock,
        startingLat,
        startingLng,
        searchRadius,
        () => {}
      )
      console.log(placeResults)
      setPlaces(placeResults)
    }
    helper()
  }, [activityBlock, startingLat, startingLng, searchRadius])

  console.log(places)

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

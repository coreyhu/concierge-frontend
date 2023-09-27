import { Timestamp } from 'google-protobuf/google/protobuf/timestamp_pb'
import {
  ActivityBlockMsg,
  GeocodeRequest,
  PlaceMsg,
  PlaceRequest,
  ReverseGeocodeRequest,
} from '@/protobuf/session_pb'

import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'
import { ActivityBlockType } from '@/types/itinerary'

const ENVOY_URL = 'http://localhost:8080'

export const geocodePosition = async (input: string) => {
  const request = new GeocodeRequest()
  request.setInput(input)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.geocode(request, {})
  return response.toObject()
}

export const reverseGeocodePosition = async (lat: number, lng: number) => {
  const request = new ReverseGeocodeRequest()
  request.setLatitude(lat).setLongitude(lng)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.reverseGeocode(request, {})
  return response.toObject()
}

export async function getPlace(
  activityBlock: ActivityBlockType,
  startingLat: number,
  startingLng: number,
  searchRadius: number,
  placeResponseCallback: (place: PlaceMsg.AsObject) => void
) {
  const request = new PlaceRequest()
  const activityMsg = new ActivityBlockMsg()

  const startTS = new Timestamp()
  startTS.fromDate(activityBlock.startTime)

  const endTS = new Timestamp()
  endTS.fromDate(activityBlock.startTime)

  activityMsg
    .setName(activityBlock.name)
    .setReasoning(activityBlock.reasoning)
    .setStart(startTS)
    .setEnd(endTS)
    .setSearchQuery(activityBlock.searchQuery)

  request
    .setActivityBlock(activityMsg)
    .setStartingLat(startingLat)
    .setStartingLng(startingLng)
    .setSearchRadius(searchRadius)

  const client = new ConciergeBackendClient(ENVOY_URL)
  console.log('creating request')
  const stream = client.getPlace(request)

  const results: PlaceMsg.AsObject[] = []
  stream.on('data', function (response) {
    console.log(response)
    const place = response.getPlace()
    if (place) placeResponseCallback(place.toObject())
  })
  stream.on('status', function (status) {
    console.log(status.code)
    console.log(status.details)
    console.log(status.metadata)
  })
  stream.on('end', function () {
    // stream end signal
    console.log('stream end signal')
  })
  // stream.cancel()
  return results
}

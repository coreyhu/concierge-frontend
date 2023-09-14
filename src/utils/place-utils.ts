import { Timestamp } from 'google-protobuf/google/protobuf/timestamp_pb'
import {
  ActivityBlockMsg,
  GeocodeRequest,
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

export const getPlaces = async (
  activityBlock: ActivityBlockType,
  startingLat: number,
  startingLng: number,
  searchRadius: number = 20
) => {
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

  request
    .setActivityBlock(activityMsg)
    .setStartingLat(startingLat)
    .setStartingLng(startingLng)
    .setSearchRadius(searchRadius)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const stream = await client.getPlace(request, {})

  stream.on('data', function (response) {
    return response.getPlace()?.toObject()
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
}

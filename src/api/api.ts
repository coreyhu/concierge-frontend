import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'

import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'
import {
  CreateUserRequest,
  ItineraryConfigMsg,
  PlanRequest,
  UserAccountMsg,
} from '@/protobuf/session_pb'
import { ENVOY_URL } from './constants'

const createUser = async (
  username: string,
  firstName: string,
  lastName: string,
  email: string,
  password: string
) => {
  const userDetails = new UserAccountMsg()
  userDetails
    .setUsername(username)
    .setEmail(email)
    .setFirstName(firstName)
    .setLastName(lastName)
    .setPassword(password)

  const request = new CreateUserRequest()
  request.setUserDetails(userDetails)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.createUser(request, {})
  return response.toObject()
}

const createItinerary = async (
  query: string,
  location: string,
  startTime: Date,
  endTime: Date,
  creatorId: string
) => {
  const itineraryConfig = new ItineraryConfigMsg()

  itineraryConfig
    .setCreatedAt(
      google_protobuf_timestamp_pb.Timestamp.fromDate(new Date(Date.now()))
    )
    .setCreatorId(creatorId)
    .setStartTime(google_protobuf_timestamp_pb.Timestamp.fromDate(startTime))
    .setEndTime(google_protobuf_timestamp_pb.Timestamp.fromDate(endTime))
    .setLocation(location)
    .setQuery(query)

  const request = new PlanRequest()
  request.setItineraryConfig(itineraryConfig)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.getPlan(request, {})
  return response.toObject()
}

export { createUser, createItinerary }

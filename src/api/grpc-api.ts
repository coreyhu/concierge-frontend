import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'

import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'
import {
    ItineraryConfigMsg,
    PlanRequest,
    UserContextMsg,
} from '@/protobuf/session_pb'

const ENVOY_URL = 'http://localhost:8080'

const createItinerary = async (
    query: string,
    location: string,
    startTime: Date,
    endTime: Date,
    userInterests: string[]
) => {
    const itineraryConfig = new ItineraryConfigMsg()
    itineraryConfig
        .setLocation(location)
        .setStartTime(
            google_protobuf_timestamp_pb.Timestamp.fromDate(startTime)
        )
        .setEndTime(google_protobuf_timestamp_pb.Timestamp.fromDate(endTime))
        .setQuery(query)

    const userContext = new UserContextMsg()
    userContext.setInterestsList(userInterests)

    const request = new PlanRequest()
    request.setItineraryConfig(itineraryConfig).setUserContext(userContext)

    const client = new ConciergeBackendClient(ENVOY_URL)
    const response = await client.getPlan(request, {})
    return response.toObject()
}

export { createItinerary }

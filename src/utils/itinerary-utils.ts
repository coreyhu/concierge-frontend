import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'
import {
  ItineraryConfigMsg,
  PlanRequest,
  UserContextMsg,
} from '@/protobuf/session_pb'

import { SupabaseClient } from '@supabase/auth-helpers-nextjs'
import { getUserProfile } from './supabase-utils'
import plan from './example-plan.json' // TODO: this is mock plan, remove this later
import { format } from 'date-fns'
// import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'

const ENVOY_URL = 'http://localhost:8080'

export function renderStartEndTime(startTime?: Date, endTime?: Date) {
  if (startTime && endTime) {
    const dateFmt = format(startTime, 'eeee MMMM d')
    const startTimeFmt = format(startTime, 'h:mm aaa')
    const endTimeFmt = format(endTime, 'h:mm aaa')
    return `${dateFmt} from ${startTimeFmt} to ${endTimeFmt}`
  } else {
    const fmtString = 'eeee MMMM d h:mm aaa'
    if (startTime) {
      const startTimeFmt = format(startTime, fmtString)
      return `Starting ${startTimeFmt}`
    } else if (endTime) {
      const endTimeFmt = format(endTime, fmtString)
      return `Ending ${endTimeFmt}`
    }
  }
  return null
}

export const createPlan = async (
  supabase: SupabaseClient,
  query: string,
  location?: string,
  startTime?: Date,
  endTime?: Date
) => {
  console.log('Starting create plan')
  const itineraryConfig = new ItineraryConfigMsg()
  itineraryConfig.setQuery(query)
  if (location) itineraryConfig.setLocation(location)
  if (startTime)
    itineraryConfig.setStartTime(
      google_protobuf_timestamp_pb.Timestamp.fromDate(startTime)
    )
  if (endTime)
    itineraryConfig.setEndTime(
      google_protobuf_timestamp_pb.Timestamp.fromDate(endTime)
    )

  const profile = await getUserProfile({ supabase })
  const userContext = new UserContextMsg()
  userContext.setInterestsList(profile?.interests ?? [])

  const request = new PlanRequest()
  request.setItineraryConfig(itineraryConfig).setUserContext(userContext)

  // TODO: uncomment this to use the real backend
  // const client = new ConciergeBackendClient(ENVOY_URL)
  // const response = await client.getPlan(request, {})
  // const plan = response.toObject()

  if (plan.plan?.activitiesList === null) {
    console.log('Missing plan')
  }
  return (
    plan.plan?.activitiesList.map((activity) => {
      return {
        name: activity.name,
        startTime: new Date(activity.start?.seconds ?? 0),
        endTime: new Date(activity.end?.seconds ?? 0),
        reasoning: activity.reasoning,
        searchQuery: activity.searchQuery,
      }
    }) || []
  )
}

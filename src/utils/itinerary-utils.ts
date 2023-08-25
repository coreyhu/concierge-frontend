import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'
import {
  ItineraryConfigMsg,
  PlanRequest,
  UserContextMsg,
} from '@/protobuf/session_pb'

import { SupabaseClient } from '@supabase/auth-helpers-nextjs'
import { getUserProfile } from './supabase-utils'
import plan from './example-plan.json'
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

  // const client = new ConciergeBackendClient(ENVOY_URL)
  // const response = await client.getPlan(request, {})
  // const plan = response.toObject()

  console.log(plan)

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
      }
    }) || []
  )
}

async function uploadItineraryConfig(
  supabase: SupabaseClient,
  user_id: string,
  query: string,
  location?: string,
  startTime?: Date,
  endTime?: Date
) {
  console.log('Uploading itinerary config')

  const { data, error } = await supabase
    .from('itinerary_configs')
    .insert({
      query: query,
      user_id: user_id,
      location: location,
      start_time: startTime,
      end_time: endTime,
    })
    .select('id')
    .maybeSingle()
  if (error?.message) {
    console.error(error)
    return { error: error.message }
  } else if (!data) {
    return { error: 'Got Unknown Error' }
  }
  return data.id
}

export async function createItinerary(
  supabase: SupabaseClient,
  query?: string,
  location?: string,
  startTime?: Date,
  endTime?: Date
) {
  const profile = await getUserProfile({ supabase })

  const itinerary_id = await uploadItineraryConfig(
    supabase,
    profile?.id ?? 'guest',
    query ?? '',
    location,
    startTime,
    endTime
  )

  console.log(itinerary_id)
  return itinerary_id
}

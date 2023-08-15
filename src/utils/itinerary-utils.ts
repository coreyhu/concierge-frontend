import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'
import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'
import {
  ItineraryConfigMsg,
  PlanRequest,
  UserContextMsg,
} from '@/protobuf/session_pb'

import { SupabaseClient } from '@supabase/auth-helpers-nextjs'
import { getUserProfile } from './supabase-utils'

const ENVOY_URL = 'http://localhost:8080'

const createPlan = async (
  supabase: SupabaseClient,
  itinerary_id: number,
  user_id: string,
  userInterests: string[],
  query?: string,
  location?: string,
  startTime?: Date,
  endTime?: Date
) => {
  console.log('Starting create plan')
  const itineraryConfig = new ItineraryConfigMsg()
  if (query) itineraryConfig.setQuery(query)
  if (location) itineraryConfig.setLocation(location)
  if (startTime)
    itineraryConfig.setStartTime(
      google_protobuf_timestamp_pb.Timestamp.fromDate(startTime)
    )
  if (endTime)
    itineraryConfig.setEndTime(
      google_protobuf_timestamp_pb.Timestamp.fromDate(endTime)
    )

  const userContext = new UserContextMsg()
  userContext.setInterestsList(userInterests)

  const request = new PlanRequest()
  request.setItineraryConfig(itineraryConfig).setUserContext(userContext)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.getPlan(request, {})
  const plan = response.toObject()
  console.log(plan)

  if (plan.plan?.activitiesList === null) {
    console.log('Missing plan')
  }

  console.log(plan)
  const { data, error } = await supabase.from('plans').insert({
    user_id,
    config_id: itinerary_id,
    activities: plan.plan?.activitiesList,
  })

  if (error?.message) {
    console.error(error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  } else if (!data) {
    return new Response(JSON.stringify({ error: 'Got Unknown Error' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }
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
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  } else if (!data) {
    return new Response(JSON.stringify({ error: 'Got Unknown Error' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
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
  // Create plan async
  createPlan(
    supabase,
    itinerary_id,
    profile?.id ?? 'guest',
    profile?.interests ?? [],
    query ?? '',
    location,
    startTime,
    endTime
  )
  console.log(itinerary_id)
  return itinerary_id
}

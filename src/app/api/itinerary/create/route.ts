import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'
import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'
import {
  ItineraryConfigMsg,
  PlanRequest,
  UserContextMsg,
} from '@/protobuf/session_pb'
import {
  SupabaseClient,
  createRouteHandlerClient,
} from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

const ENVOY_URL = 'http://localhost:8080'

const createPlan = async (
  supabase: SupabaseClient,
  query: string,
  location: string,
  startTime: Date,
  endTime: Date,
  userInterests: string[]
) => {
  const itineraryConfig = new ItineraryConfigMsg()
  itineraryConfig
    .setLocation(location)
    .setStartTime(google_protobuf_timestamp_pb.Timestamp.fromDate(startTime))
    .setEndTime(google_protobuf_timestamp_pb.Timestamp.fromDate(endTime))
    .setQuery(query)

  const userContext = new UserContextMsg()
  userContext.setInterestsList(userInterests)

  const request = new PlanRequest()
  request.setItineraryConfig(itineraryConfig).setUserContext(userContext)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.getPlan(request, {})
  const plan = response.toObject()

  if (plan.plan) {
    supabase.from('plans').insert({
      activties: plan.plan.activitiesList,
    })
  }
}

export async function POST(request: Request) {
  const args = await request.json()
  const supabase = createRouteHandlerClient({ cookies })

  // Save to database
  createPlan(
    supabase,
    args.query,
    args.location,
    args.startTime,
    args.endTime,
    args.userInterests
  )

  const { data, error } = await supabase
    .from('itinerary_configs')
    .insert({
      query: args.query,
      location: args.location,
      start_time: args.startTime,
      end_time: args.endTime,
    })
    .select('id')
    .maybeSingle()
  console.log(error)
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
  console.log('Created itinerary with id: ' + data.id)
  return new Response(JSON.stringify({ itinerary_id: data.id }), {
    headers: { 'content-type': 'application/json' },
  })
}

'use client'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import PlanFeedback from './plan-feedback'
import PlanView from './plan-view'
import { cookies } from 'next/headers'
import { createPlan } from '@/utils/itinerary-utils'

export default async function PlanPage({ params }: { params: { id: string } }) {
  const supabase = createServerComponentClient({ cookies })

  // const { data: config } = await supabase
  //   .from('itinerary_configs')
  //   .select('*')
  //   .eq('id', params.id)
  //   .single()
  const fetchConfig = async () => {
    await fetch(`${process.env.HOST}/api/itinerary/${params.id}`, {
      method: 'get',
    })
  }

  fetchConfig()

  console.log(config)

  createPlan(
    supabase,
    Number(params.id),
    config.query,
    config.location,
    config.start_time,
    config.end_time
  )
  const { data: plan, error } = await supabase
    .from('plans')
    .select('*')
    .eq('config_id', params.id)
    .single()

  if (error) {
    console.error(error)
  }

  console.log(plan)

  return (
    <div className="flex w-full flex-row flex-wrap justify-between">
      <PlanFeedback />
      <PlanView plan={plan} />
    </div>
  )
}

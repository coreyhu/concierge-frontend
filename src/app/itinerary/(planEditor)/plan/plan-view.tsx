'use client'
import { H4 } from '@/components/ui/typography'
import { ActivityCard, ActivityCardSkeleton } from './activity-card'
import { createPlan } from '@/utils/itinerary-utils'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useEffect, useState } from 'react'
import { ActivityBlockType } from '@/types/itinerary'

export default function PlanView({
  query,
  queryLocation,
  startTime,
  endTime,
}: {
  query: string
  queryLocation?: string
  startTime?: Date
  endTime?: Date
}) {
  const [plan, setPlan] = useState<ActivityBlockType[]>([])
  useEffect(() => {
    const getPlan = async () => {
      const supabase = createClientComponentClient()
      console.log('Getting plan')
      const result = await createPlan(
        supabase,
        query,
        queryLocation,
        startTime,
        endTime
      )
      console.log(result)
      setPlan(result)
    }
    getPlan()
  }, [])

  let contents
  if (!plan) {
    contents = [0, 1, 2, 3].map((_, index) => (
      <ActivityCardSkeleton key={index} />
    ))
  } else {
    contents = plan.map((activity, index) => (
      <ActivityCard key={index} activity={activity} />
    ))
  }
  return (
    <div className="flex flex-col">
      <H4>Proposed Agenda</H4>
      {contents}
    </div>
  )
}

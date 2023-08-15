'use client'

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useEffect } from 'react'
import { usePlannerContext } from '../../layout'
import PlanFeedback from './plan-feedback'
import PlanView from './plan-view'
import { plan } from '@/app/itinerary/plan/example-plan.json'
import { createItinerary } from '@/utils/itinerary-utils'

export default function PlanPage() {
  const supabase = createClientComponentClient()
  const { itineraryFields, activities, setActivities } = usePlannerContext()
  useEffect(() => {
    async function getActivities() {
      if (itineraryFields?.query && setActivities) {
        const activityCandidates = await createItinerary(
          supabase,
          itineraryFields.query,
          itineraryFields.location,
          itineraryFields.startTime,
          itineraryFields.endTime
        )

        setActivities(activityCandidates)
      } else if (setActivities) {
        setActivities(
          plan.activitiesList.map((activity) => {
            return {
              name: activity.name,
              startTime: new Date(activity.start.seconds),
              endTime: new Date(activity.start.seconds),
              reasoning: activity.reasoning,
            }
          })
        )
        console.log(plan.activitiesList)
      }
    }
    getActivities()
  }, [itineraryFields, setActivities, supabase])

  if (!itineraryFields?.query) {
    return <p>Loading...</p>
  }
  console.log(itineraryFields)
  return (
    <div className="flex w-full flex-row flex-wrap justify-between">
      <PlanFeedback />
      {activities && <PlanView plan={activities} />}
    </div>
  )
}

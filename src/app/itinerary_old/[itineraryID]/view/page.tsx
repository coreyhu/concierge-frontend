import * as React from 'react'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { Card } from '@/components/ui/card'

export default async function ViewItineraryPage({
  params: { itineraryID },
}: {
  params: { itineraryID: string }
}) {
  const supabase = createServerComponentClient({ cookies })
  const { data, error } = await supabase
    .from('plans')
    .select('activities, created_at, updated_at')
    .eq('config_id', itineraryID)

  console.log('got plans', data)

  return (
    <>
      {data?.map((plan, planIdx) => {
        return (
          <Card key={`plan-${planIdx}`}>
            <h1>Viewing Itinerary {itineraryID}</h1>
            <h2>Activities</h2>
            {plan.activities.map(
              (
                activity: {
                  name: string
                  reasoning: string
                  searchQuery: string
                  suggestedActivityTypesList: string
                },
                activityIdx: number
              ) => {
                return (
                  <div key={`plan-${planIdx}-${activityIdx}`}>
                    {activity.name}
                    {activity.reasoning}
                  </div>
                )
              }
            )}
          </Card>
        )
      })}
    </>
  )
}

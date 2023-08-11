import * as React from 'react'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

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
          <div key={`plan-${planIdx}`}>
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
          </div>
        )
      })}
    </>
  )
}

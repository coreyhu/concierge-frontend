'use client'

import PlanActivitiesComponent from '@/components/plan-components/plan/plan-component'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { H1 } from '@/components/ui/typography'
import { ActivityBlockType } from '@/types/itinerary'
import { createPlan } from '@/utils/itinerary-utils'
import { TabsContent } from '@radix-ui/react-tabs'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { parseISO } from 'date-fns'
import { useSelectedLayoutSegment } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function PlanPage({
  searchParams,
}: {
  searchParams: {
    query: string
    queryLocation?: string
    startTime?: string
    endTime?: string
  }
}) {
  const segment = useSelectedLayoutSegment()
  // const [query, setQuery] = useState<string>(searchParams.query)
  // const [queryLocation, setQueryLocation] = useState<string>(
  //   searchParams.queryLocation || ''
  // )
  // const [startTime, setStartTime] = useState<Date>()
  // const [endTime, setEndTime] = useState<Date>()

  // const query = searchParams.query
  // const queryLocation = searchParams.queryLocation
  // const queryLocation = searchParams.queryLocation
  // Should I run plan here?
  // useEffect(() => {
  //   console.log('Running set params')
  //   setStartTime(
  //     searchParams.startTime ? parseISO(searchParams.startTime) : undefined
  //   )
  //   setEndTime(
  //     searchParams.endTime ? parseISO(searchParams.endTime) : undefined
  //   )
  // }, [searchParams.startTime, searchParams.endTime])

  const query = searchParams.query
  const queryLocation = searchParams.queryLocation
  const startTime = searchParams.startTime
    ? parseISO(searchParams.startTime)
    : undefined
  const endTime = searchParams.endTime
    ? parseISO(searchParams.endTime)
    : undefined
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
    if (query) {
      getPlan()
    }
  }, [])

  return (
    <section className="m-auto w-11/12 lg:w-4/5">
      <Tabs defaultValue={segment || 'plan'} className="w-fit">
        <header className="flex flex-row items-center justify-between">
          <div className="mb-4 flex w-full flex-row flex-wrap items-center justify-between space-y-2">
            <H1>
              Create <br /> Your Plan
            </H1>
          </div>
          <TabsList className="grid w-max grid-cols-3">
            <TabsTrigger value="plan">Plan</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="confirm">Confirm</TabsTrigger>
          </TabsList>
        </header>

        <TabsContent value="plan">
          <PlanActivitiesComponent
            query={query}
            queryLocation={queryLocation}
            startTime={startTime}
            endTime={endTime}
            plan={plan}
          />
        </TabsContent>
        <TabsContent value="activities"></TabsContent>
        <TabsContent value="confirm"></TabsContent>
      </Tabs>
      {/* {props.children} */}
    </section>
  )
}

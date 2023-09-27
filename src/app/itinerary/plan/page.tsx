'use client'

import PlanActivitiesComponent from '@/components/plan-components/plan/plan-component'
import ActivitiesComponent from '@/components/plan-components/activities/activities-component'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { H1, H3 } from '@/components/ui/typography'
import { ActivityBlockType } from '@/types/itinerary'
import { createPlan } from '@/utils/itinerary-utils'
import { TabsContent } from '@radix-ui/react-tabs'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { parseISO } from 'date-fns'
import { useEffect, useState } from 'react'
import ConfirmComponent from '@/components/plan-components/confirm/confirm-component'
import { usePathname, useRouter } from 'next/navigation'
import LocationSubtitle from '@/components/plan-components/activities/location-subtitle'

interface titlesType {
  [key: string]: { title: JSX.Element; subtitle?: JSX.Element }
}

const titles: titlesType = {
  plan: {
    title: (
      <>
        Create <br /> Your Plan
      </>
    ),
  },
  activities: {
    title: <>Find Activities</>,
    subtitle: <>Near Santa Clara, CA</>,
  },
  confirm: { title: <>Confirm</> },
}

export default function PlanPage({
  searchParams,
}: {
  searchParams: {
    query: string
    queryLocation?: string
    startTime?: string
    endTime?: string
    tab?: string
  }
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState<string>(searchParams.tab || 'plan')

  // Get itinerary config search params from URL
  const query = searchParams.query
  const queryLocation = searchParams.queryLocation
  const startTime = searchParams.startTime
    ? parseISO(searchParams.startTime)
    : undefined
  const endTime = searchParams.endTime
    ? parseISO(searchParams.endTime)
    : undefined

  // Generate plan from itinerary config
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

  // Get user's location
  const [userLat, setUserLat] = useState<number>(0)
  const [userLng, setUserLng] = useState<number>(0)
  const [userPosition, setUserPosition] = useState<string>('Somewhere')
  useEffect(() => {
    const helper = async () => {
      let tryPos = false
      if (navigator.permissions && navigator.permissions.query) {
        const result = await navigator.permissions.query({
          name: 'geolocation',
        })
        if (result.state === 'granted' || result.state === 'prompt') {
          tryPos = true
        }
      } else if (navigator.geolocation) {
        tryPos = true
      }
      if (!tryPos) {
        return
      }

      navigator.geolocation.getCurrentPosition(
        async (g: GeolocationPosition) => {
          setUserLat(g.coords.latitude)
          setUserLng(g.coords.longitude)
          setUserPosition(
            await LocationSubtitle({
              lat: g.coords.latitude,
              lng: g.coords.longitude,
            })
          )
        }
      )
    }
    helper()
  }, [])

  const handleTabChange = (value: string) => {
    // Update state when tab is clicked on Tabs and update the URL query parameter
    const current = new URLSearchParams(searchParams)

    // update the URL query parameter
    current.set('tab', value)

    const search = current.toString()
    const queryParams = search ? `?${search}` : ''
    router.push(`${pathname}${queryParams}`)
  }

  useEffect(() => {
    // Triggered with URL change. If the URL query parameter changes, update active tab
    if (searchParams.tab) {
      setActiveTab(searchParams.tab)
    }
  }, [searchParams.tab])

  return (
    <section className="m-auto w-11/12 lg:w-4/5">
      <Tabs
        value={activeTab}
        defaultValue="plan"
        onValueChange={(value) => handleTabChange(value)}
        className="w-full"
      >
        <header className="mb-4 flex flex-row items-center justify-between">
          <div>
            <H1>{titles[activeTab].title}</H1>
            {titles[activeTab].subtitle && (
              <H3 className="text-muted-foreground">
                {activeTab == 'activities' ? (
                  <>Near {userPosition}</>
                ) : (
                  titles[activeTab].subtitle
                )}
              </H3>
            )}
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
            nextTab={() => handleTabChange('activities')}
          />
        </TabsContent>
        <TabsContent value="activities">
          <ActivitiesComponent
            plan={plan}
            searchLat={userLat}
            searchLng={userLng}
          />
        </TabsContent>
        <TabsContent value="confirm">
          <ConfirmComponent />
        </TabsContent>
      </Tabs>
    </section>
  )
}

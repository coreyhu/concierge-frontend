import { parseISO } from 'date-fns'
import PlanFeedback from './plan-feedback'
import PlanView from './plan-view'
import { ItineraryConfigView } from '@/app/itinerary/(planEditor)/plan/itinerary-config-view'
import { Button } from '@/components/ui/button'

export default async function PlanPage({
  searchParams,
}: {
  searchParams: {
    query: string
    queryLocation?: string
    startTime?: string
    endTime?: string
  }
}) {
  const query = searchParams.query
  const queryLocation = searchParams.queryLocation
  // Should I run plan here?
  const startTime = searchParams.startTime
    ? parseISO(searchParams.startTime)
    : undefined

  const endTime = searchParams.endTime
    ? parseISO(searchParams.endTime)
    : undefined

  return (
    <div>
      <div className="relative grid w-full grid-cols-1 justify-items-stretch gap-4 md:grid-cols-2">
        <ItineraryConfigView
          query={query}
          location={queryLocation}
          startTime={startTime}
          endTime={endTime}
        />
        <PlanView
          query={query}
          queryLocation={queryLocation}
          startTime={startTime}
          endTime={endTime}
        />
        <PlanFeedback />
        <Button className="sticky bottom-4 col-span-1 md:col-start-2">
          Confirm
        </Button>
      </div>
    </div>
  )
}

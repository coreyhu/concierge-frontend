import { ActivityBlockType } from '@/types/itinerary'
import PlanFeedback from './plan-feedback'
import PlanView from './plan-view'
import { ItineraryConfigView } from '@/components/plan-components/plan/itinerary-config-view'
import { Button } from '@/components/ui/button'

export default function PlanActivitiesComponent({
  query,
  queryLocation,
  startTime,
  endTime,
  plan,
  nextTab,
}: {
  query: string
  queryLocation?: string
  startTime?: Date
  endTime?: Date
  plan: ActivityBlockType[]
  nextTab: () => void
}) {
  return (
    <div className="relative grid w-full grid-cols-1 justify-items-stretch gap-4 md:grid-cols-2">
      <ItineraryConfigView
        query={query}
        location={queryLocation}
        startTime={startTime}
        endTime={endTime}
      />
      <PlanView plan={plan} />
      <PlanFeedback />
      <Button
        onClick={nextTab}
        className="sticky bottom-4 col-span-1 md:col-start-2"
      >
        Continue
      </Button>
    </div>
  )
}

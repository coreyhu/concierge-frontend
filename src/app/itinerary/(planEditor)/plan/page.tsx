import { parseISO } from 'date-fns'
import PlanFeedback from './plan-feedback'
import PlanView from './plan-view'

export default async function PlanPage({
  params,
  searchParams,
}: {
  params: { id: string }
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
    <div className="flex w-full flex-row flex-wrap justify-between">
      <PlanFeedback />
      <PlanView
        query={query}
        queryLocation={queryLocation}
        startTime={startTime}
        endTime={endTime}
      />
    </div>
  )
}

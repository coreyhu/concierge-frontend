'use client'
import { H4 } from '@/components/ui/typography'
import { ActivityCard, ActivityCardSkeleton } from './activity-card'
import { ActivityBlockType } from '@/types/itinerary'

export default function PlanView({ plan }: { plan: ActivityBlockType[] }) {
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
    <div className="row-span-2 flex w-full flex-col">
      <H4 className="mb-2">Proposed Agenda</H4>

      <div className="space-y-2 p-4 md:p-0">{contents}</div>
    </div>
  )
}

import { H4 } from '@/components/ui/typography'
import ActivityCard from './activity-card'
import { ActivityBlockType } from '@/types/itinerary'

export default function PlanView({ plan }: { plan: ActivityBlockType[] }) {
  return (
    <div className="flex flex-col">
      <H4>Proposed Agenda</H4>
      {plan.map((activity, index) => (
        <ActivityCard key={index} activity={activity} />
      ))}
    </div>
  )
}

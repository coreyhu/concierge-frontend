import { H4 } from '@/components/ui/typography'
import { ActivityBlockType } from '../../layout'
import ActivityCard from './activity-card'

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

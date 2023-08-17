import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { H4 } from '@/components/ui/typography'
import { ActivityBlockType } from '@/types/itinerary'

export function ActivityCard({ activity }: { activity: ActivityBlockType }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <H4>{activity.name}</H4>
        </CardTitle>
      </CardHeader>
    </Card>
  )
}

export function ActivityCardSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Skeleton />
        </CardTitle>
      </CardHeader>
    </Card>
  )
}

import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { H4 } from '@/components/ui/typography'
import { ActivityBlockType } from '../../layout'

export default function ActivityCard({
  activity,
}: {
  activity: ActivityBlockType
}) {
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

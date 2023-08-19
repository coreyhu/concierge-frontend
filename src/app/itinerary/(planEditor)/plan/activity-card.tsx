import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ActivityBlockType } from '@/types/itinerary'
import { format } from 'date-fns'

export function ActivityCard({ activity }: { activity: ActivityBlockType }) {
  const startAMPM = format(activity.startTime, 'a')
  const endAMPM = format(activity.endTime, 'a')
  const startTime = format(activity.startTime, 'h:mm')
  const endTime = format(activity.endTime, 'h:mm')

  let timeString
  if (startAMPM === endAMPM) {
    timeString = `${startTime} - ${endTime} ${startAMPM}`
  } else {
    timeString = `${startTime} ${startAMPM} - ${endTime} ${endAMPM}`
  }

  return (
    <Card>
      <CardHeader className="grid grid-cols-3 gap-x-4 space-y-0">
        <span className="font-base col-span-3 text-sm md:col-span-1 md:text-base">
          {timeString}
        </span>
        <span className="col-span-2 text-base font-bold">{activity.name}</span>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-x-4">
        <span className="col-start-1 col-end-4 md:col-start-2">
          {activity.reasoning}
        </span>
      </CardContent>
      {/* <CardFooter></CardFooter> */}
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

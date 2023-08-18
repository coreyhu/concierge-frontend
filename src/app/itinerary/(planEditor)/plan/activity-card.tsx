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
      {/* <CardHeader></CardHeader> */}
      <CardContent className="grid w-full grid-cols-3 gap-x-4 p-4">
        <span className="col-span-1 text-right font-bold">{timeString}</span>
        <div className="col-span-2">
          <span className="font-bold">{activity.name}</span>
          <p className="mt-1">{activity.reasoning}</p>
        </div>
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

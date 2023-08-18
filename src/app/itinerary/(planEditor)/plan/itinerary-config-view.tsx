import { H3, Muted } from '@/components/ui/typography'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export const ItineraryConfigView = ({
  query,
  location,
  startTime,
  endTime,
}: {
  query: string
  location?: string
  startTime?: Date
  endTime?: Date
}) => {
  function renderTime(startTime?: Date, endTime?: Date) {
    if (startTime && endTime) {
      const dateFmt = format(startTime, 'eeee MMMM d')
      const startTimeFmt = format(startTime, 'h:mm aaa')
      const endTimeFmt = format(endTime, 'h:mm aaa')
      return `${dateFmt} from ${startTimeFmt} to ${endTimeFmt}`
    } else {
      const fmtString = 'eeee MMMM d h:mm aaa'
      if (startTime) {
        const startTimeFmt = format(startTime, fmtString)
        return `Starting ${startTimeFmt}`
      } else if (endTime) {
        const endTimeFmt = format(endTime, fmtString)
        return `Ending ${endTimeFmt}`
      }
    }
    return null
  }

  return (
    <Card className="sticky top-20 h-fit">
      <CardContent className="flex flex-row items-center justify-between py-2">
        <div className="flex flex-col">
          <H3>{query}</H3>
          {(startTime || endTime) && (
            <Muted>{renderTime(startTime, endTime)}</Muted>
          )}
          {location && <Muted>{location}</Muted>}
        </div>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </CardContent>
    </Card>
  )
}

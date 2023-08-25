import { H3, Muted } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { renderStartEndTime } from '@/utils/itinerary-utils'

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
  return (
    <Card className="sticky top-20 h-fit">
      <CardContent className="flex flex-row items-center justify-between p-4">
        <div className="flex flex-col">
          <H3>{query}</H3>
          {(startTime || endTime) && (
            <Muted>{renderStartEndTime(startTime, endTime)}</Muted>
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

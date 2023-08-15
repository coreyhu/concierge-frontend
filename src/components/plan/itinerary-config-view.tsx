'use client'

import { H3, Muted } from '@/components/ui/typography'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'

export const ItineraryConfigView = ({
  query,
  location,
  startTime,
  endTime,
}: {
  query: string
  location: string
  startTime: Date
  endTime: Date
}) => {
  function renderTime(startTime: Date | null, endTime: Date | null) {
    if (startTime && endTime) {
      const dateFmt = format(startTime, 'eeee MMMM d')
      const startTimeFmt = format(startTime, 'h:mm aaa')
      const endTimeFmt = format(endTime, 'h:mm aaa')
      return `${dateFmt} from ${startTimeFmt} to ${endTimeFmt}`
    } else {
      const fmtString = 'eeee MMMM d at h:mm aaa'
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
    <div className="flex flex-row space-x-2">
      <div className="flex flex-col text-right">
        <H3>{query}</H3>
        {(startTime || endTime) && (
          <Muted>{renderTime(startTime, endTime)}</Muted>
        )}
        <Muted>{location}</Muted>
      </div>
      <div className="flex flex-col space-y-1">
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </div>
    </div>
  )
}

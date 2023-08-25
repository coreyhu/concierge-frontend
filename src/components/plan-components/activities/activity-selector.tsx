'use client'
import { ActivityBlockType } from '@/types/itinerary'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { HorizontalScrollArea } from '@/components/ui/scroll-area'

export default function ActivitySelector({
  plan,
  selectedActivityIdx,
  setSelectedActivityIdx,
}: {
  plan: ActivityBlockType[]
  selectedActivityIdx: number
  setSelectedActivityIdx: (idx: number) => void
}) {
  return (
    <HorizontalScrollArea className="w-fit whitespace-nowrap rounded-lg border p-2 lg:w-1/5 lg:whitespace-normal">
      <div className="flex h-fit w-fit items-center gap-1 lg:h-fit lg:flex-col lg:items-start ">
        {plan.map((activityBlock: ActivityBlockType, i: number) => (
          <Button
            key={i}
            variant="ghost"
            onClick={() => setSelectedActivityIdx(i)}
            className={cn(
              i === selectedActivityIdx
                ? 'bg-muted hover:bg-muted'
                : 'hover:bg-transparent hover:underline',
              'justify-center text-center lg:h-fit lg:w-full lg:justify-start lg:text-start'
            )}
          >
            {activityBlock.name}
          </Button>
        ))}
      </div>
    </HorizontalScrollArea>
  )
}

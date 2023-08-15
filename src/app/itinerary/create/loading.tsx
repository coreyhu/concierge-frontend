import { H1 } from '@/components/ui/typography'
import { IconLoader2 } from '@tabler/icons-react'

export default function createItinerary() {
  return (
    <section className="m-auto flex w-4/5 flex-col items-start justify-center lg:w-1/2">
      <H1>
        Create <br /> Your Itinerary
      </H1>
      <IconLoader2 className="h-4 w-4 animate-spin" />
    </section>
  )
}

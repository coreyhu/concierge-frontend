import { H1 } from '@/components/ui/typography'
import { CreateItineraryForm } from './create-itinerary-form'

export default function createItinerary() {
  return (
    <section className="m-auto flex w-4/5 flex-col items-start justify-center lg:w-1/2">
      <H1>
        Create <br /> Your Itinerary
      </H1>
      <CreateItineraryForm />
    </section>
  )
}

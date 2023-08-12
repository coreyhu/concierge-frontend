import { CreateItineraryForm } from './create-itinerary-form'

export default function createItinerary() {
  return (
    <section className="m-auto flex w-1/2 flex-col items-start justify-center">
      <h1 className="mb-4 scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
        Create <br /> Your Itinerary
      </h1>
      <CreateItineraryForm />
    </section>
  )
}

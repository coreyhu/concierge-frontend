import { Separator } from '@/components/ui/separator'
import { CreateItineraryForm } from '@/app/itinerary_old/create/create-itinerary-form'
import { IconMapPin } from '@tabler/icons-react'

export default async function CreateItineraryPage() {
  return (
    <div className="flex">
      <div className="w-3/5 place-items-center space-y-6 justify-self-center">
        <div>
          <div className="mb-1 flex">
            <IconMapPin width="27" height="27" className="mr-1 inline" />
            <h3 className="inline text-lg font-medium">Create an Itinerary</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Tell us a little bit about your availability
          </p>
        </div>
        <Separator />
        <CreateItineraryForm />
      </div>
    </div>
  )
}

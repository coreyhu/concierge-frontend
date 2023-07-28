import { Separator } from "@/components/ui/separator"
import { CreateItineraryForm } from "@/app/itinerary/create/create-itinerary-form"

export default function CreateItineraryPage() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Create an Itinerary</h3>
                <p className="text-sm text-muted-foreground">
                    Tell us a little bit about your availability
                </p>
            </div>
            <Separator />
            <CreateItineraryForm />
        </div>
    )
}
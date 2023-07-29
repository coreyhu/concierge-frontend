import { Separator } from "@/components/ui/separator"
import { IconMapPin } from "@tabler/icons-react"
import { FindActivityForm } from "@/app/itinerary/find/find-activities-form"

export default function CreateItineraryPage() {
    return (
        <div className="space-y-6">
            <div>
                <div className="align-items-center mb-1 flex">
                    <IconMapPin width="27" height="27" className="mr-1 inline"/>
                    <h3 className="inline text-lg font-medium">Find Activities</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                    Find activities matching your plan
                </p>
            </div>
            <Separator />
            <FindActivityForm />
        </div>
    )
}
import { Separator } from '@/components/ui/separator'
import { IconMapPin } from '@tabler/icons-react'
import { FindActivityForm } from '@/app/itinerary/[itineraryID]/find_activities/find-activities-form'

interface ParamsProps {
    params: {
        itineraryID: string
    }
}

export default function CreateItineraryPage({ params }: ParamsProps) {
    return (
        <div className="space-y-6">
            <div>
                <div className="mb-1 flex">
                    <IconMapPin
                        width="27"
                        height="27"
                        className="mr-1 inline"
                    />
                    <h3 className="inline text-lg font-medium">
                        Find Activities
                    </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                    Find activities matching your plan
                </p>
            </div>
            <Separator orientation="vertical" />
            <FindActivityForm itineraryID={params.itineraryID} />
        </div>
    )
}

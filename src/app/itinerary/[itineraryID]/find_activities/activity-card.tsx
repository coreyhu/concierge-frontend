import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { ActivityBlockMsg, PlaceMsg } from '@/protobuf/session_pb'

interface ActivityDetails {
    activityBlock: ActivityBlockMsg.AsObject
    places: PlaceMsg.AsObject[]
}

export default function ActivityCard({
    activityBlock,
    places,
}: ActivityDetails) {
    return (
        <Card>
            <CardHeader className="grid grid-cols-[1fr_110px] items-start gap-4 space-y-0">
                <div className="space-y-1">
                    <CardTitle>{activityBlock.name}</CardTitle>
                    <CardDescription>{activityBlock.reasoning}</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                {places.map((place) => (
                    <div key={place.placeId}>
                        <p>{place.name}</p>
                        <p>{place.address}</p>
                        <p>{place.description}</p>
                        <p>
                            {place.rating}/{place.maxRating} ({place.nRatings})
                        </p>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}

import { Separator } from '@/components/ui/separator'
import { CreateItineraryForm } from '@/app/itinerary/create/create-itinerary-form'
import { IconMapPin } from '@tabler/icons-react'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { getUserProfile } from '@/api/supabase-api'

export default async function CreateItineraryPage() {
    const supabase = createServerComponentClient({ cookies })
    const profile = await getUserProfile({ supabase })

    if (!profile) {
        return <div>Not signed in</div>
    }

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
                        Create an Itinerary
                    </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                    Tell us a little bit about your availability
                </p>
            </div>
            <Separator />
            <CreateItineraryForm profile={profile} />
        </div>
    )
}

import { Separator } from '@/components/ui/separator'
import { EditProfileForm } from '@/components/auth/edit-profile-form'
import { IconUserCog } from '@tabler/icons-react'
import { getUserProfile } from '@/api/supabase-api'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export default async function EditProfilePage() {
    const supabase = createServerComponentClient({ cookies })
    const profile = await getUserProfile({ supabase })

    if (!profile) {
        return <div>Not Signed In</div>
    }

    return (
        <div className="grid grid-cols-4 space-y-6">
            <div className="col-span-2 col-start-2 space-y-2">
                <div>
                    <div className="mb-1 flex">
                        <IconUserCog
                            width="27"
                            height="27"
                            className="mr-1 inline"
                        />
                        <h3 className="inline text-lg font-medium">
                            Update your profile
                        </h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Add your information below
                    </p>
                </div>
                <Separator />
                <EditProfileForm profile={profile} />
            </div>
        </div>
    )
}

import { Separator } from '@/components/ui/separator'
import { EditProfileForm } from '@/components/auth/edit-profile-form'
import { IconMapPin } from '@tabler/icons-react'
import { getUserProfile } from '@/api/supabase-api'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export default async function EditProfilePage() {
  const supabase = createServerComponentClient({ cookies })
  const profile = await getUserProfile({ client: supabase })

  if (!profile) {
    return <div>Not Signed In</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-1 flex">
          <IconMapPin width="27" height="27" className="mr-1 inline" />
          <h3 className="inline text-lg font-medium">Update your profile</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Add your information below
        </p>
      </div>
      <Separator />
      <EditProfileForm profile={profile} />
    </div>
  )
}

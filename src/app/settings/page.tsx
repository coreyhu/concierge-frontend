import { EditProfileForm } from '@/app/settings/edit-profile-form'
import { getUserProfile } from '@/utils/supabase-utils'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { CardLayout } from '@/components/card-layout'

export default async function EditProfilePage() {
  const supabase = createServerComponentClient({ cookies })
  const profile = await getUserProfile({ supabase })

  if (!profile) {
    return <div>Not Signed In</div>
  }

  return (
    <CardLayout
      title="Account Information"
      description="Update your account below"
    >
      <EditProfileForm profile={profile} />
    </CardLayout>
  )
}

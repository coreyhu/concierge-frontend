import { getUserProfile } from '@/api/supabase-api'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

interface ItineraryLayoutProps {
    children: React.ReactNode
}

export default async function AuthLayout({ children }: ItineraryLayoutProps) {
    const supabase = createServerComponentClient({ cookies })
    const profile = await getUserProfile({ supabase })
    if (profile) {
        redirect('/profile')
    }
    return { children }
}

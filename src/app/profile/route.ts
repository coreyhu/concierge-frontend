import { getUserProfile } from '@/api/supabase-api'
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
    const requestUrl = new URL(request.url)
    const supabase = createRouteHandlerClient({ cookies })
    const profile = await getUserProfile({ supabase })
    if (profile) {
        // Redirect to user's profile page
        return NextResponse.redirect(
            requestUrl.origin + '/profile/' + profile.username
        )
    } else {
        return NextResponse.redirect(requestUrl.origin + '/signup')
    }
}

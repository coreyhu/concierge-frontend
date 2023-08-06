import { getUserProfile } from '@/api/supabase-api'
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  // The `/auth/callback` route is required for the server-side auth flow implemented
  // by the Auth Helpers package. It exchanges an auth code for the user's session.
  // https://supabase.com/docs/guides/auth/auth-helpers/nextjs#managing-sign-in-with-code-exchange
  const requestUrl = new URL(request.url)
  const supabase = createRouteHandlerClient({ cookies })
  const profile = await getUserProfile({ client: supabase })
  if (profile) {
    // Redirect to user's profile page
    return NextResponse.redirect(
      requestUrl.origin + '/profile/' + profile.username
    )
  } else {
    return NextResponse.redirect(requestUrl.origin + '/signup')
  }
}

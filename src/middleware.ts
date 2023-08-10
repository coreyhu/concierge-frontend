import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'

import type { NextRequest } from 'next/server'
import { getUserProfile } from './utils/supabase-utils'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  // Refresh session if expired - required for Server Components
  // https://supabase.com/docs/guides/auth/auth-helpers/nextjs#managing-session-with-middleware
  await supabase.auth.getSession()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const profile = await getUserProfile({ supabase })

  // if user is signed in and the current path is an auth page redirect the user to /profile
  if (profile) {
    // assumes user is accessing /profile, /login, or /signup from matcher below
    return NextResponse.redirect(
      new URL(`/profile/${profile?.username}`, req.url)
    )
  }

  // if user is not signed in and the current path is not / redirect the user to /
  if (!user && req.nextUrl.pathname === '/profile') {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return res
}

export const config = {
  matcher: ['/signup', '/login', '/profile'],
}

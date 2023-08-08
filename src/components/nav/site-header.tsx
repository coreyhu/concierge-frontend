import Link from 'next/link'
import * as React from 'react'
import { siteConfig } from '@/config/site'
import { Button } from '@/components/ui/button'
import { MainNav } from '@/components/nav/main-nav'
import { ThemeToggle } from '@/components/theme-toggle'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { UserProfileButton } from '@/components/auth/user-profile-button'
import { cookies } from 'next/headers'
import { getUserProfile } from '@/api/supabase-api'

export const dynamic = 'force-dynamic'

export async function SiteHeader() {
    const supabase = createServerComponentClient({ cookies })
    // const session = await getServerSession(authOptions)
    // const sessionUser = session?.user || null
    let userActions
    const profile = await getUserProfile({ supabase })

    if (profile) {
        userActions = (
            <>
                <UserProfileButton
                    handle={profile.handle}
                    profileImageUrl={profile.avatar_url}
                />
            </>
        )
    } else {
        userActions = (
            <>
                <Link href={siteConfig.links.login}>
                    <Button>Login</Button>
                </Link>
                <Link href={siteConfig.links.signup}>
                    <Button variant="ghost">Sign Up</Button>
                </Link>
            </>
        )
    }

    return (
        <header className="sticky top-0 z-40 w-full border-b bg-background">
            <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
                <MainNav items={siteConfig.mainNav} />
                <div className="flex flex-1 items-center justify-end space-x-4">
                    <nav className="flex items-center space-x-1">
                        {userActions}
                        <ThemeToggle />
                    </nav>
                </div>
            </div>
        </header>
    )
}

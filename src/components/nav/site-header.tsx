import Link from 'next/link'
import * as React from 'react'
import { siteConfig } from '@/config/site'
import { Button } from '@/components/ui/button'
import { MainNav } from '@/components/nav/main-nav'
import { ThemeToggle } from '@/components/theme-toggle'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { UserProfileButton } from '../auth/user-profile-button'

export async function SiteHeader() {
  const session = await getServerSession(authOptions)
  let userActions
  const sessionUser = session?.user || null
  if (sessionUser) {
    console.log(session)
    userActions = (
      <React.Fragment>
        <UserProfileButton
          name={sessionUser.name || ''}
          profileImageUrl={sessionUser.image || ''}
        />
      </React.Fragment>
    )
  } else {
    userActions = (
      <React.Fragment>
        <Link href={siteConfig.links.login}>
          <Button>Login</Button>
        </Link>
        <Link href={siteConfig.links.signup}>
          <Button variant="ghost">Sign Up</Button>
        </Link>
      </React.Fragment>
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

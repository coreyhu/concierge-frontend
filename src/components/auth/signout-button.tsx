'use client'

import { signOut } from 'next-auth/react'

function SignOutButton() {
  return (
    <span
      onClick={async () => {
        await signOut()
      }}
      className="h-full w-full cursor-pointer text-red-500"
    >
      Sign Out
    </span>
  )
}

export { SignOutButton }

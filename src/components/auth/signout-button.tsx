'use client'

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'

function SignOutButton() {
    const supabase = createClientComponentClient()
    const router = useRouter()

    async function signOut() {
        await supabase.auth.signOut()
        router.refresh()
    }

    return (
        <span
            className="h-full w-full cursor-pointer text-red-500"
            onClick={signOut}
        >
            Sign Out
        </span>
    )
}

export { SignOutButton }

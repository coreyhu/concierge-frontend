'use client'

import { Button } from '@/components/ui/button'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { IconBrandGithubFilled, IconBrandGoogle } from '@tabler/icons-react'

export const dynamic = 'force-dynamic'

const supabase = createClientComponentClient()
interface GithubSigninButtonProps {
    buttonText?: string
    buttonProps?: React.ComponentProps<typeof Button>
    iconProps?: React.ComponentProps<typeof IconBrandGithubFilled>
}

const GithubSignInButton = ({
    buttonText = 'Sign in with Github',
    buttonProps = { variant: 'outline' },
    iconProps = { className: 'mr-2 h-4 w-4' },
}: GithubSigninButtonProps) => {
    async function signInWithGitHub() {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'github',
            options: {
                redirectTo: `${location.origin}/api/auth/callback`,
            },
        })
        if (error) console.log(data, error)
    }

    return (
        <Button {...buttonProps} onClick={signInWithGitHub}>
            <IconBrandGithubFilled {...iconProps} />
            {buttonText}
        </Button>
    )
}

interface GoogleSigninButtonProps {
    buttonText?: string
    buttonProps?: React.ComponentProps<typeof Button>
    iconProps?: React.ComponentProps<typeof IconBrandGoogle>
}

const GoogleSignInButton = ({
    buttonText = 'Sign in with Google',
    buttonProps = { variant: 'outline' },
    iconProps = { className: 'mr-2 h-4 w-4' },
}: GoogleSigninButtonProps) => {
    async function signInWithGoogle() {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/api/auth/callback`,
                queryParams: {
                    access_type: 'offline',
                    prompt: 'consent',
                },
            },
        })
        if (error) console.log(data, error)
    }

    return (
        <Button {...buttonProps} onClick={signInWithGoogle}>
            <IconBrandGoogle
                strokeWidth={3}
                strokeLinecap="square"
                strokeLinejoin="miter"
                {...iconProps}
            />
            {buttonText}
        </Button>
    )
}

export { GithubSignInButton, GoogleSignInButton }

import { SignupForm } from '@/components/auth/signup-form'
import { AuthCard } from '@/components/auth/auth-card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function SignupPage() {
    const footer = (
        <Link href="/login">
            <Button variant="link" className="w-full">
                Log in to an existing account
            </Button>
        </Link>
    )
    return (
        <AuthCard
            title="Sign Up"
            description="Join Concierge today!"
            footer={footer}
        >
            <SignupForm />
        </AuthCard>
    )
}

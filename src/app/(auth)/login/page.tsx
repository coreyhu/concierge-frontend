import { AuthCard } from '@/components/auth/auth-card'
import { LoginForm } from '@/components/auth/login-form'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function LoginPage() {
    const footer = (
        <Link href="/signup">
            <Button variant="link" className="w-full">
                New to Concierge? Sign up
            </Button>
        </Link>
    )
    return (
        <AuthCard
            title="Log In"
            description="Sign into your existing Concierge account"
            footer={footer}
        >
            <LoginForm />
        </AuthCard>
    )
}

import { AuthCard } from '@/components/auth/auth-card'
import { CreateProfileForm } from '@/components/auth/create-profile-form'

export default function SignupPage() {
  return (
    <AuthCard
      title="Create a Profile"
      description="We'll need a few more details before getting started."
    >
      <CreateProfileForm />
    </AuthCard>
  )
}

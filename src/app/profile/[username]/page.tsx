import { getUserProfile } from '@/api/supabase-api'
import { UserAvatar } from '@/components/auth/user-profile-button'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import Link from 'next/link'

export default async function ProfilePage({
    params: { username },
}: {
    params: { username: string }
}) {
    const supabase = createServerComponentClient({ cookies })

    const profile = await getUserProfile({ supabase, username: username })

    if (!profile) {
        return <div>User {username} not found</div>
    }

    const {
        data: { user },
    } = await supabase.auth.getUser()

    const isSignedIn = user?.id === profile.id
    function renderActionButton() {
        const isCurrentUser = user && profile && user?.id === profile.id
        if (isCurrentUser) {
            return (
                <Link href={`/profile/settings`}>
                    <Button>Edit Profile</Button>
                </Link>
            )
        } else {
            return <Button>Follow</Button>
        }
    }

    const missingDetails = (
        <span className="text-muted-foreground">Nothing here yet</span>
    )

    return (
        <Card>
            <CardHeader className="flex flex-row">
                <aside className="col-span-1 mx-8 flex flex-col items-center gap-y-3">
                    <UserAvatar
                        src={profile.avatar_url}
                        size="md"
                        handle={profile.handle}
                    />
                    <div>
                        <CardTitle className="text-2xl">
                            {profile.handle}
                        </CardTitle>
                        <CardDescription className="text-lg">
                            {profile.full_name}
                        </CardDescription>
                    </div>
                    {isSignedIn && renderActionButton()}
                </aside>

                <Separator orientation="vertical" className="h-100 m-2" />
                <div className="container mx-4 flex flex-col gap-y-4 self-center justify-self-center">
                    <div>
                        <p className="text-lg font-bold">About Me</p>
                        <div>{profile.bio || missingDetails}</div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold">Interests</h4>
                        <div className="space-x-1 space-y-1">
                            {profile.interests?.map((interest, i) => (
                                <Badge
                                    key={'user_interest_' + i}
                                    variant="outline"
                                >
                                    {interest}
                                </Badge>
                            )) || missingDetails}
                        </div>
                    </div>
                </div>
            </CardHeader>
        </Card>
    )
}

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SignOutButton } from './signout-button'
import Link from 'next/link'

function fallbackTextFromUserHandle(handle: string) {
    return (
        handle.charAt(1).toUpperCase() +
        handle.charAt(handle.length - 1).toUpperCase()
    )
}

const sizes = ['xs', 'sm', 'md', 'lg', 'xlg']

interface UserAvatarProps {
    src: string
    avatarProps?: React.ComponentProps<typeof Avatar>
    avatarImageProps?: React.ComponentProps<typeof AvatarImage>
    size?: (typeof sizes)[number]
    handle?: string
}

export function UserAvatar({
    src,
    size = 'sm',
    avatarProps,
    avatarImageProps,
    handle,
}: UserAvatarProps) {
    const fallbackText = handle ? fallbackTextFromUserHandle(handle) : undefined
    // const fallbackComponent = fallback || <Skeleton className="h-full w-full" />

    const fallback = (
        <span className={`text-${size === 'md' ? 'base' : size}`}>
            {fallbackText}
        </span>
    )

    let avatarClassNames = avatarProps?.className || ''
    if (size === 'xs') {
        avatarClassNames = 'h-9 w-9 ' + avatarClassNames
    } else if (size === 'sm') {
        avatarClassNames = 'h-20 w-20 ' + avatarClassNames
    } else if (size === 'md') {
        avatarClassNames = 'h-32 w-32 ' + avatarClassNames
    } else if (size === 'lg') {
        avatarClassNames = 'h-54 w-54 ' + avatarClassNames
    } else if (size === 'xl') {
        avatarClassNames = 'h-64 w-64 ' + avatarClassNames
    }

    return (
        <Avatar {...avatarProps} className={avatarClassNames}>
            <AvatarImage
                // className="transition-transform duration-100 hover:scale-105"
                src={
                    src ||
                    `https://source.boringavatars.com/marble/160/${handle}`
                }
                alt={handle}
                {...avatarImageProps}
            />
            <AvatarFallback>{fallback}</AvatarFallback>
        </Avatar>
    )
}

interface UserProfileButtonProps {
    handle?: string
    profileImageUrl: string
}

export function UserProfileButton({
    handle,
    profileImageUrl,
}: UserProfileButtonProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <UserAvatar src={profileImageUrl} handle={handle} size="xs" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>
                    Hi, <span className="font-bold">{handle}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem>
                        <Link href="/profile" className="h-full w-full">
                            Profile
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <Link
                            href="/profile/settings"
                            className="h-full w-full"
                        >
                            Settings
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <SignOutButton />
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

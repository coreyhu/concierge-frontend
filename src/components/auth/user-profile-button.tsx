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
import { Skeleton } from '@/components/ui/skeleton'
import { SignOutButton } from './signout-button'
import Link from 'next/link'

const sizes = ['xs', 'sm', 'md', 'lg', 'xlg']

interface UserAvatarProps {
  src: string
  size?: (typeof sizes)[number]
  alt?: string
  fallback?: string
}

export function UserAvatar({ src, alt, fallback }: UserAvatarProps) {
  const fallbackComponent = fallback || <Skeleton className="h-full w-full" />

  let classNames =
    'cursor-pointer transition-shadow duration-100 hover:drop-shadow-md'
  if (size === 'xs') {
    classNames = 'h-9 w-9 ' + classNames
  } else if (size === 'sm') {
    classNames = 'h-20 w-20 ' + classNames
  } else if (size === 'md') {
    classNames = 'h-32 w-32 ' + classNames
  } else if (size === 'lg') {
    classNames = 'h-54 w-54 ' + classNames
  } else if (size === 'xl') {
    classNames = 'h-64 w-64 ' + classNames
  }

  return (
    <Avatar className="h-9 w-9 cursor-pointer transition-shadow duration-100 hover:drop-shadow-md">
      <AvatarImage
        className="transition-transform duration-100 hover:scale-105"
        src={src}
        alt={alt}
      />
      <AvatarFallback>{fallbackComponent}</AvatarFallback>
    </Avatar>
  )
}

interface UserProfileButtonProps {
  handle?: string
  profileImageUrl: string
}

function fallbackTextFromUserHandle(handle: string) {
  return (
    handle.charAt(1).toUpperCase() +
    handle.charAt(handle.length - 1).toUpperCase()
  )
}

export function UserProfileButton({
  name,
  profileImageUrl,
}: UserProfileButtonProps) {
  // const userImage = profileImageUrl
  const altText = handle
  const fallbackText = handle ? fallbackTextFromUserHandle(handle) : undefined
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <UserAvatar
          src={profileImageUrl}
          alt={altText}
          size="xs"
          fallback={fallbackText}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>
          Hi, <span className="font-bold">{handle}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Link href="/profile/">Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <SignOutButton />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

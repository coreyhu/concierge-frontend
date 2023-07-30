import { Button } from "@/components/ui/button"

import {
Avatar,
AvatarFallback,
AvatarImage,
} from "@/components/ui/avatar"
import { User } from "next-auth"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { SignOutButton } from "./signout-button"


type UserAvatarProps = {
    src: string
    alt?: string
    fallback?: string
}

function UserAvatar({ src, alt, fallback }: UserAvatarProps) {
    const fallbackComponent = fallback || <Skeleton className="h-full w-full"/>
    return (
        <Avatar className="h-9 w-9 cursor-pointer rounded-lg transition-all duration-100 hover:border-2 hover:border-slate-500">
            <AvatarImage src={src} alt={alt} />
            <AvatarFallback>
                {fallbackComponent}
            </AvatarFallback>
        </Avatar>
    )
}
  
type UserProfileButtonProps = {
    name: string,
    profileImageUrl: string,
}

function fallbackTextFromUsername(username: string) {
    const nameWords = username.split(" ")
    const firstLetter = nameWords[0][0]
    const lastLetter = nameWords[nameWords.length - 1][0]
    return `${firstLetter.toUpperCase()}${lastLetter.toUpperCase()}`
}


async function UserProfileButton({name, profileImageUrl}: UserProfileButtonProps) {
    const userImage = profileImageUrl
    const altText = name
    const fallbackText = fallbackTextFromUsername(name)
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <UserAvatar src={userImage} alt={altText} fallback={fallbackText} />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel>Hi, {name}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Keyboard shortcuts</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
                <SignOutButton/>
            </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export {UserAvatar, UserProfileButton}
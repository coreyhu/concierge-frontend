"use client"

import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"
import { IconBrandGithubFilled, IconBrandGoogle } from "@tabler/icons-react"

type GithubSigninButtonProps = {
    buttonText?: string,
    buttonProps?: React.ComponentProps<typeof Button>,
    iconProps?: React.ComponentProps<typeof IconBrandGithubFilled>
}
  
const GithubSignInButton = ({ 
  buttonText = "Sign in with Github", 
  buttonProps = {variant: "outline"}, 
  iconProps = {className: "mr-2 h-4 w-4"}
}: GithubSigninButtonProps) => {
    return <Button 
      {...buttonProps}
      onClick={() => signIn("github")}
     >
      <IconBrandGithubFilled {...iconProps} />
      {buttonText}
    </Button>
}

type GoogleSigninButtonProps = {
  buttonText?: string,
  buttonProps?: React.ComponentProps<typeof Button>,
  iconProps?: React.ComponentProps<typeof IconBrandGoogle>
}

const GoogleSignInButton = ({
  buttonText = "Sign in with Google", 
  buttonProps = {variant: "outline"}, 
  iconProps = {className: "mr-2 h-4 w-4"}
}: GoogleSigninButtonProps) => {
  return <Button 
    {...buttonProps}
    onClick={() => signIn("google")}
   >
    <IconBrandGoogle strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" {...iconProps} />
    {buttonText}
  </Button>
}

export { GithubSignInButton, GoogleSignInButton }
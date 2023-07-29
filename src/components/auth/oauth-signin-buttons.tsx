"use client"

import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"
import { IconBrandGithubFilled, IconBrandGoogle } from "@tabler/icons-react"

type GithubSigninButtonProps = {
    buttonText?: string,
    buttonProps?: React.ComponentProps<typeof Button>,
    iconProps?: React.ComponentProps<typeof IconBrandGithubFilled>
}

const defaultProps = {
  buttonProps: {variant: "outline"},
  iconProps: {className: "mr-2 h-4 w-4"}
}

const githubDefaultProps = {
    ...defaultProps,
    buttonText: "Sign in with Github"
  };
  
const GithubSignInButton = ({ buttonText, buttonProps, iconProps }: GithubSigninButtonProps) => {
    return <Button 
      {...buttonProps}
      onClick={() => signIn("github")}
     >
      <IconBrandGithubFilled {...iconProps} />
      {buttonText}
    </Button>
}
GithubSignInButton.defaultProps = githubDefaultProps;


type GoogleSigninButtonProps = {
  buttonText?: string,
  buttonProps?: React.ComponentProps<typeof Button>,
  iconProps?: React.ComponentProps<typeof IconBrandGoogle>
}

const googleDefaultProps = {
  ...defaultProps,
  buttonText: "Sign in with Google"
};

const GoogleSignInButton = ({ buttonText, buttonProps, iconProps }: GoogleSigninButtonProps) => {
  return <Button 
    {...buttonProps}
    onClick={() => signIn("google")}
   >
    <IconBrandGoogle strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" {...iconProps} />
    {buttonText}
  </Button>
}
GoogleSignInButton.defaultProps = googleDefaultProps;

export { GithubSignInButton, GoogleSignInButton }
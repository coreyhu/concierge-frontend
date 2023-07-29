"use client"

import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"
import { IconBrandGithubFilled } from "@tabler/icons-react"

type GithubLoginButtonProps = {
    buttonText?: string,
    buttonprops?: React.ComponentProps<typeof Button>,
    iconProps?: React.ComponentProps<typeof IconBrandGithubFilled>
}

const defaultProps = {
    buttonText: "Sign in with Github",
    buttonProps: {},
    iconProps: {}
  };
  
const GithubSignInButton = ({ buttonText, buttonprops, iconProps }: GithubLoginButtonProps) => {
    return <Button 
    {...buttonprops}
    onClick={() => signIn("github")}
     >
      <IconBrandGithubFilled {...iconProps} />
      {buttonText}
    </Button>
}

GithubSignInButton.defaultProps = defaultProps;

export { GithubSignInButton }
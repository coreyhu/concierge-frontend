"use client";

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GithubSignInButton, GoogleSignInButton } from "@/components/auth/oauth-signin-buttons";

type AuthCardProps = {
    cardTitle: string,
    cardDescription: string,
    formContent: React.ReactNode,
    ctaText: string
}

function AuthCard({ cardTitle, cardDescription, formContent, ctaText }: AuthCardProps) { 
    return <Card className="m-auto w-4/5 xl:w-2/5">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">{cardTitle}</CardTitle>
        <CardDescription>
          {cardDescription}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid w-full gap-4">
        <div className="grid grid-cols-1 space-y-2 md:grid-cols-2 md:space-x-2 md:space-y-0">
          <GithubSignInButton/> 
          <GoogleSignInButton/> 
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        {formContent}
      </CardContent>
      <CardFooter className="flex flex-col content-stretch space-y-2">
        <Link href="/signup" className="w-full ">
          <Button className="w-full">Login</Button>
        </Link>
        <Link href="/signup" className="w-full" prefetch>
          <Button variant="secondary" className="w-full">
            {ctaText}
          </Button>
        </Link>
      </CardFooter>
    </Card >
}

export { AuthCard }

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


function LoginCard() {
  return (
    <Card className="m-auto w-4/5 xl:w-2/5">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Log In</CardTitle>
        <CardDescription>
          Log in to your existing Concierge account with your email and password
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 justify-stretch gap-x-6 gap-y-2 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-6">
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
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col content-stretch space-y-2">
        <Link href="/signup" className="w-full ">
          <Button className="w-full">Login</Button>
        </Link>
        <Link href="/signup" className="w-full" prefetch>
          <Button variant="secondary" className="w-full">
            Create an Account
          </Button>
        </Link>
      </CardFooter>
    </Card >
  )
}

export { LoginCard }

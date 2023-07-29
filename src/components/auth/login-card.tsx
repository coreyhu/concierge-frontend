import * as React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthCard } from "./auth-card";


function LoginCard() {
  const formContent = (<React.Fragment>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="me@example.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" />
      </div>
  </React.Fragment>
    )
  return (
    <AuthCard 
      cardTitle="Log In" 
      cardDescription="Log in to your existing Concierge account with your email and password" 
      ctaText="Create an Account" 
      formContent={formContent}
    />
  )
}

export { LoginCard }

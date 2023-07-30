"use client"

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

function SignOutButton() {
  return (
    <span onClick={() => signOut()} className="text-red-500">
        Sign Out
    </span>
  )
}

export { SignOutButton }

"use client"

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

function SignOutButton() {
  return (
    <span onClick={() => signOut()} className="h-full w-full cursor-pointer text-red-500">
        Sign Out
    </span>
  )
}

export { SignOutButton }

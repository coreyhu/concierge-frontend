import { Metadata } from "next"
import Image from "next/image"

import { Separator } from "@/components/ui/separator"
// import { SidebarNav } from "@/app/examples/forms/components/sidebar-nav"

export const metadata: Metadata = {
  title: "Forms",
  description: "Advanced form example using react-hook-form and Zod.",
}

const sidebarNavItems = [
  {
    title: "Profile",
    href: "/examples/forms",
  },
  {
    title: "Account",
    href: "/examples/forms/account",
  },
  {
    title: "Appearance",
    href: "/examples/forms/appearance",
  },
  {
    title: "Notifications",
    href: "/examples/forms/notifications",
  },
  {
    title: "Display",
    href: "/examples/forms/display",
  },
]

interface ItineraryLayoutProps {
  children: React.ReactNode
}

export default function ItineraryLayout({ children }: ItineraryLayoutProps) {
  return (
    <div className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
      <div className="space-y-0.5">
        <h2 className="text-2xl font-bold tracking-tight">Plan your Day</h2>
        <p className="text-muted-foreground">
          Tell us a little about your availability
        </p>
      </div>
      <Separator />
      <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
        {/* <aside className="mx-4 lg:w-1/5"> */}
          {/* <SidebarNav items={sidebarNavItems} /> */}
        {/* </aside> */}
        <div className="flex-1 lg:max-w-2xl">
          {children}
        </div>
      </div>
    </div>
  )
}
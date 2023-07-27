import Link from "next/link"
import Image from "next/image"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { Separator } from "@/components/ui/separator"

function SiteFooter() {
  return (
    <footer className="w-full rounded-none bg-slate-100 pb-10 shadow dark:bg-gray-900">
        {/* container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0 */}
        <div className="container flex max-w-screen-xl space-x-4 sm:justify-between md:py-8">
            <Link href="/" className="mb-4 flex items-center sm:mb-0">
            <Icons.logo className="m-1 h-6 w-6"/>
              <span className="self-center whitespace-nowrap text-2xl font-semibold dark:text-white">
                Concierge
              </span>
            </Link>

            <ul className="mb-6 flex flex-wrap items-center text-sm font-medium text-gray-500 dark:text-gray-400 sm:mb-0">
              <li>
                <Link href="#" className="mr-4 hover:underline md:mr-6 ">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="mr-4 hover:underline md:mr-6">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="mr-4 hover:underline md:mr-6 ">
                  Licensing
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        <Separator className="mx-auto my-4 w-3/4"/>
          <div className="block text-sm text-gray-500 dark:text-gray-400 sm:text-center">
            © 2023{" "}
            <Link href="https://flowbite.com/" className="hover:underline">
              Concierge
            </Link>
            . All Rights Reserved.
          </div>
    </footer>
  )
}

export { SiteFooter }

import Link from 'next/link'

import { Separator } from '@/components/ui/separator'
import { siteConfig } from '@/config/site'
import { IconBrandEnvato } from '@tabler/icons-react'

function SiteFooter() {
    return (
        <footer className="w-full rounded-none bg-slate-100 pb-10 shadow dark:bg-gray-900">
            <div className="container pt-4">
                <div className="flex h-fit flex-col items-center justify-center space-x-4 md:flex-row md:justify-between md:space-x-0">
                    <Link href="/" className="mb-4 flex items-center md:mb-0">
                        <IconBrandEnvato className="m-1 h-6 w-6" />
                        <span className="self-center whitespace-nowrap text-2xl font-semibold dark:text-white">
                            {siteConfig.name}
                        </span>
                    </Link>

                    <ul className="flex flex-wrap items-center text-sm font-medium text-gray-500 dark:text-gray-400 md:mb-0">
                        <li>
                            <Link
                                href="#"
                                className="mr-4 hover:underline md:mr-6 "
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="#"
                                className="mr-4 hover:underline md:mr-6"
                            >
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="#"
                                className="mr-4 hover:underline md:mr-6 "
                            >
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
                <Separator className="mx-auto my-4" />
                <div className="block text-center text-sm text-gray-500 dark:text-gray-400 md:text-left">
                    © 2023{' '}
                    <Link href="/" className="hover:underline">
                        {siteConfig.name}
                    </Link>
                    . All Rights Reserved.
                </div>
            </div>
        </footer>
    )
}

export { SiteFooter }

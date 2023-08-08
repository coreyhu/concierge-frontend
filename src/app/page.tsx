import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { buttonVariants } from '@/components/ui/button'

export default function IndexPage() {
    return (
        <section>
            <div className="flex max-w-[980px] flex-col items-start gap-2">
                <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-4xl">
                    Beautifully designed components.{' '}
                    <br className="hidden sm:inline" />
                    Built for scale.
                </h1>
                <p className="max-w-[700px] text-lg text-muted-foreground">
                    Accessible and customizable components that you can copy and
                    paste into your apps. Free. Open Source. And Next.js 13
                    Ready.
                </p>
            </div>
            <div className="flex gap-4">
                <Link
                    href={siteConfig.links.createItinerary}
                    className={buttonVariants()}
                >
                    Create an Itinerary
                </Link>
                <Link
                    href={siteConfig.links.login}
                    className={buttonVariants({ variant: 'outline' })}
                >
                    Login
                </Link>
            </div>
        </section>
    )
}

import { Separator } from '@/components/ui/separator'
import { SidebarNav } from '@/components/sidebar'

type ItemType = {
    title: string
    href: string
}

type ItineraryLayoutProps = {
    title: React.ReactNode
    subtitle?: React.ReactNode
    urlPrefix?: string
    sidebarItems: ItemType[]
    children: React.ReactNode
}

export default function SidebarLayout({
    title,
    subtitle,
    urlPrefix,
    sidebarItems,
    children,
}: ItineraryLayoutProps) {
    return (
        <div className="grid gap-y-6">
            <div className="space-y-0.5">
                <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
                {subtitle && (
                    <p className="text-muted-foreground">{subtitle}</p>
                )}
            </div>
            <Separator />
            <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
                <aside className="lg:mx-4 lg:w-1/5">
                    <SidebarNav items={sidebarItems} urlPrefix={urlPrefix} />
                </aside>
                <div className="flex-1 lg:max-w-2xl">{children}</div>
            </div>
        </div>
    )
}

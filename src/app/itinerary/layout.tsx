import SidebarLayout from '@/components/sidebar-layout'
const sidebarNavItems = [
    {
        title: 'Create',
        href: '/itinerary/create',
    },
    {
        title: 'Find Activities',
        href: '/itinerary/find',
    },
    {
        title: 'Feedback',
        href: '/itinerary/feedback',
    },
    {
        title: 'View',
        href: '/itinerary/view',
    },
]

interface ItineraryLayoutProps {
    children: React.ReactNode
}

export default function ItineraryLayout({ children }: ItineraryLayoutProps) {
    return (
        <SidebarLayout
            title="Itinerary"
            subtitle="Tell us a little about your availability"
            sidebarItems={sidebarNavItems}
        >
            {children}
        </SidebarLayout>
    )
}

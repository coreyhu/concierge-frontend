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
  return <div>{children}</div>
}

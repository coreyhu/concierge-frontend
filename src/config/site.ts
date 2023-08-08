export type SiteConfig = typeof siteConfig

export const siteConfig = {
    name: 'Concierge',
    description: 'Beautifully designed. Built for scale.',
    mainNav: [
        {
            title: 'Create a Plan',
            href: '/itinerary/create',
        },
    ],
    links: {
        login: '/login',
        signup: '/signup',
        createItinerary: '/itinerary/create',
    },
}

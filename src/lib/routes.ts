/**
 * Canonical route map for the marketing site and dashboard. Single source of
 * truth for navigation links; owned by the app-shell team.
 */
export const ROUTES = {
  home: '/',
  howItWorks: '/how-it-works',
  industries: (slug: string) => `/industries/${slug}`,
  pricing: '/pricing',
  results: '/results',
  resources: '/resources',
  faq: '/faq',
  contact: '/contact',
  dashboard: {
    root: '/dashboard',
    leads: '/dashboard/leads',
    bookings: '/dashboard/bookings',
    activity: '/dashboard/activity',
    settings: '/dashboard/settings',
    billing: '/dashboard/billing',
  },
} as const;

// The specialty pages: one per industry Sunstate has real client work in, plus
// website redesigns. Footer, /services, the sitemap and /llms.txt all read this
// list, so a new page only has to be added here and under app/.

export type Industry = {
  href: string
  /** Short link text (footer, related links). */
  label: string
  /** Full name, for /llms.txt and the sitemap. */
  title: string
  /** One line for /llms.txt. */
  desc: string
  /** The question on the case-study card that points here. */
  ask: string
  /** The answer line on that card. */
  cta: string
}

export const INDUSTRIES: Industry[] = [
  {
    href: '/pest-control-website-design',
    label: 'Pest Control Websites',
    title: 'Pest Control Website Design',
    desc: 'Websites for pest control companies: city and service pages, pest guides, estimate forms wired to the CRM. Built for clients in Arizona, Nevada and Utah.',
    ask: 'Run a pest control company?',
    cta: 'See how we build pest control websites',
  },
  {
    href: '/landscaping-website-design',
    label: 'Landscaping Websites',
    title: 'Landscaping Website Design',
    desc: 'Websites for landscaping, hardscape and turf companies: portfolio pages, city pages, photo quote forms and estimates customers sign on their phone.',
    ask: 'Run a landscaping company?',
    cta: 'See how we build landscaping websites',
  },
  {
    href: '/pressure-washing-website-design',
    label: 'Pressure Washing Websites',
    title: 'Pressure Washing & Window Cleaning Website Design',
    desc: 'Websites for pressure washing and window cleaning companies: city and service-in-city pages, live reviews and lead-source tracking on every quote.',
    ask: 'Run a cleaning company?',
    cta: 'See how we build pressure washing websites',
  },
  {
    href: '/contractor-app-development',
    label: 'Contractor Apps',
    title: 'Contractor & Construction App Development',
    desc: 'Custom iOS and Android apps for contractors and field-service companies: estimates, e-signatures, bids, scheduling, crew apps and AI takeoffs.',
    ask: 'Run crews in the field?',
    cta: 'See the apps we build for contractors',
  },
  {
    href: '/website-redesign',
    label: 'Website Redesign',
    title: 'Website Redesign & WordPress Rebuilds',
    desc: 'Rebuilds of slow, dated or hacked websites (WordPress included) in hand-coded Next.js, keeping the URLs and content that already rank.',
    ask: 'Outgrown your current site?',
    cta: 'See how we rebuild websites',
  },
]

export const getIndustry = (href: string) => INDUSTRIES.find((i) => i.href === href)

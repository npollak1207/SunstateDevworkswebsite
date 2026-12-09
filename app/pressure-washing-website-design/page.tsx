import type { Metadata } from 'next'
import IndustryTemplate, { type IndustryContent } from '@/components/IndustryTemplate'
import { openGraphBase } from '@/lib/metadata'

// Industry page for pressure washing and window cleaning companies, built on
// Canyon Cleaning Solutions and its sister store, Canyon Supply Co. Every number
// is a fact recorded in lib/projects-data.ts; keep it so.

const PATH = '/pressure-washing-website-design'
const PAGE_URL = `https://sunstatedevworks.com${PATH}`

const description = 'Pressure washing and window cleaning website design: city and service pages, live reviews and the lead source on every quote. See Canyon Cleaning’s results.'

export const metadata: Metadata = {
  title: 'Pressure Washing & Window Cleaning Website Design',
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...openGraphBase,
    url: PAGE_URL,
    title: 'Pressure Washing & Window Cleaning Website Design | Sunstate DevWorks',
    description,
  },
}

const content: IndustryContent = {
  path: PATH,
  crumb: 'Pressure Washing Websites',
  eyebrow: 'For pressure washing & window cleaning companies',
  h1: ['Pressure washing website design', 'that fills the schedule.'],
  intro: 'We built the website for Canyon Cleaning Solutions, a window cleaning and pressure washing company that serves the whole Phoenix metro, and the online store for its sister company, Canyon Supply Co. Here is what we build for cleaning companies, and what it did for Canyon.',
  // Canyon Cleaning: 695 clicks and ~170K impressions (Mar 20 to Dec 2, 2026);
  // 16 city + 10 service-in-city + 17 service pages. Canyon Supply: 3,424 products.
  stats: [
    { n: '695', l: 'Clicks from Google, Mar to Dec 2026' },
    { n: '170K', l: 'Search impressions' },
    { n: '43', l: 'City & service pages' },
    { n: '3,424', l: 'Products in their supply store' },
  ],
  why: {
    heading: ['People search by service,', 'and by city.'],
    paragraphs: [
      'Nobody types “exterior cleaning company.” They search for pressure washing in Scottsdale or window cleaning in Gilbert, and Google shows the company with a page that answers exactly that.',
      'Most cleaning company websites have one services page and a contact form, so they never show up for those searches. We build a page for each city you serve, with its own neighborhoods and ZIP codes, and a page for each service in your best cities, all prerendered so Google reads every word.',
      'Then we tell you which marketing is working. Every quote request arrives with where the visitor came from, so you can see whether it was Google, an ad or a listing that brought in the job.',
    ],
  },
  features: {
    heading: ['Built from what works', 'for cleaning companies.'],
    items: [
      { t: 'City pages with real local detail', d: 'A page for every city you cover, with its own neighborhoods, ZIP ranges and nearby cities, so none of them read like copies.' },
      { t: 'Service-in-city pages', d: 'Pages for the exact searches that book jobs, like pressure washing in Scottsdale or window cleaning in Gilbert.' },
      { t: 'A page for every service', d: 'Windows, concrete, roofs, solar panels or whatever you offer, each on its own page with its own schema.' },
      { t: 'The lead source on every quote', d: 'Quote emails show the visitor’s UTM tags and Google, Bing or Facebook click IDs, so you know which marketing pays.' },
      { t: 'Your live Google rating', d: 'A rating badge that stays current, with a fallback if Google’s API is down, so new visitors see your reviews first.' },
      { t: 'Fast, prerendered pages', d: 'Every page ships as static HTML with its own title, canonical and structured data, so it loads fast on a phone.' },
      { t: 'An online store, if you sell supplies', d: 'A full catalog with Stripe checkout, customer accounts, rewards and a Google Merchant feed, like Canyon Supply Co.' },
      { t: 'Secure by default', d: 'Security headers and long-term caching of static assets, with no plugins to patch.' },
    ],
  },
  work: {
    heading: ['A cleaning company', 'and its supply store.'],
    slugs: ['canyon-cleaning-solutions', 'canyon-supply-co'],
    quote: {
      body: 'They built sites for both of my businesses and nailed the look on each one. Clean, fast, and simple for customers to get in touch. Working with a local team that actually answers made the whole thing painless.',
      name: 'Cole T.',
      role: 'Owner, Canyon Cleaning & Canyon Supply Co',
    },
  },
  reviewContext: 'cleaning company websites',
  faqs: {
    heading: ['Cleaning company websites,', 'answered.'],
    items: [
      { q: 'Will a website like this get my cleaning company found on Google?', a: 'It depends on your market and your competition, so we won’t promise rankings. For Canyon Cleaning Solutions, Google Search Console recorded about 170,000 impressions and 695 clicks from March 20 to December 2, 2026, and monthly clicks grew from 52 in April to between 94 and 131 a month from September through November.' },
      { q: 'Do you only build for pressure washing companies?', a: 'No. Canyon Cleaning offers window cleaning and pressure washing, and the same structure of city, service and service-in-city pages works for any exterior cleaning business.' },
      { q: 'How will I know which ads and listings bring in quotes?', a: 'Every quote email includes where the visitor came from: their first and latest visit, UTM tags, and Google, Bing or Facebook click IDs.' },
      { q: 'Can you build an online store for cleaning equipment?', a: 'Yes. For Canyon Supply Co we built a 3,424-product store with Stripe checkout, customer accounts, rewards, an admin dashboard and a Google Merchant feed.' },
      { q: 'How long does a cleaning company website take?', a: 'Most marketing sites ship in 3 to 5 weeks. Larger builds, like a store with a full catalog, take longer. You get a written scope with a fixed timeline before any work starts.' },
      { q: 'Do I own the website?', a: 'Completely. Every line of code, every page and the hosting setup are handed to you on delivery. No monthly platform fee and no lock-in.' },
    ],
  },
  cta: {
    eyebrow: 'Cleaning company websites · Booking now',
    title: <>Let&apos;s build a site<br />that <span className="serif-em" style={{ color: 'var(--accent)' }}>fills the schedule.</span></>,
    blurb: 'Tell us which cities you cover and what you clean. We will send back a plan and a timeline, usually within one business day.',
  },
  service: {
    name: 'Pressure washing website design',
    serviceType: 'Website design for pressure washing and window cleaning companies',
    audience: 'Pressure washing and window cleaning companies',
    description,
  },
  related: [
    { href: '/web-design-phoenix', label: 'Web design in Phoenix' },
    { href: '/services/web-development', label: 'Custom web development' },
    { href: '/website-redesign', label: 'Website redesigns' },
  ],
}

export default function PressureWashingPage() {
  return <IndustryTemplate c={content} />
}

import type { Metadata } from 'next'
import IndustryTemplate, { type IndustryContent } from '@/components/IndustryTemplate'
import { getProject } from '@/lib/projects'
import { openGraphBase } from '@/lib/metadata'

// Industry page for landscaping, hardscape and turf companies, built on the
// Easy Landscape Solutions website and its business app. Every number is a
// fact recorded in lib/projects-data.ts; keep it so.

const PATH = '/landscaping-website-design'
const PAGE_URL = `https://sunstatedevworks.com${PATH}`

const description = 'Landscaping website design from the team behind Easy Landscape Solutions: portfolio pages, city pages, photo quote forms and estimates signed on a phone.'

export const metadata: Metadata = {
  title: 'Landscaping Website Design',
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...openGraphBase,
    url: PAGE_URL,
    title: 'Landscaping Website Design | Sunstate DevWorks',
    description,
  },
}

const els = getProject('els-business-app')

const content: IndustryContent = {
  path: PATH,
  crumb: 'Landscaping Websites',
  eyebrow: 'For landscaping, hardscape & turf companies',
  h1: ['Landscaping website design', 'that wins the job.'],
  intro: 'We built the website and the business app for Easy Landscape Solutions, a family-run hardscape and turf company in Gilbert, Arizona. Their site puts real yards first, ranks in the cities they serve, and turns a quote request into a signed estimate.',
  // Easy Landscape: 51 project pages, 8 city pages, 7 service pages. ELS app: about 20 hours a week saved.
  stats: [
    { n: '51', l: 'Project pages' },
    { n: '8', l: 'City pages' },
    { n: '7', l: 'Service pages' },
    { n: '20 hrs', l: 'Saved a week with their app' },
  ],
  why: {
    heading: ['In landscaping,', 'the portfolio sells the job.'],
    paragraphs: [
      'Homeowners hiring for turf, pavers or a full backyard want to see finished yards before they call. A gallery of stock photos tells them nothing. Real projects, each on its own page with the materials and the city it was built in, show them exactly what they will get.',
      'They also search by service and by city: artificial turf in Gilbert, a paver patio in Queen Creek. We give each city you work in and each service you offer its own page, marked up so Google knows what you build and where.',
      'Then we make the next step easy from a phone. Homeowners send photos of their yard with the quote request, and when the estimate is ready they open it from a text and sign it on the spot.',
    ],
  },
  features: {
    heading: ['Built from what works', 'for landscapers.'],
    items: [
      { t: 'Portfolio first', d: 'A page for every finished project and a gallery that puts real yards ahead of stock photos. Easy Landscape’s has 51.' },
      { t: 'City & service pages', d: 'A page for each city you serve and each service you offer, with LocalBusiness, Service and FAQ schema on every one.' },
      { t: 'Photo quote form', d: 'Homeowners attach up to five photos of their yard, compressed in the browser so the upload works on a phone.' },
      { t: 'Estimates signed on a phone', d: 'Estimates open from a link, get signed with a one-time code, and can be verified on your website afterward.' },
      { t: 'Your live Google rating', d: 'Your rating and review count refresh automatically through the day, with a fallback if Google’s API is down.' },
      { t: 'A blog your team runs', d: 'A CMS for your blog, plus your Instagram feed on the site, so it keeps growing without waiting on a developer.' },
      { t: 'Fast on any phone', d: 'Hand-coded Next.js with motion that stays smooth, instead of a page builder that slows down with every photo you add.' },
      { t: 'The office, in an app', d: 'If you want it, a native app for leads, estimates, scheduling, texting and expenses, on the same backend as your site.' },
    ],
  },
  work: {
    heading: ['One landscaping company,', 'website and app.'],
    slugs: ['easy-landscape-solutions', 'els-business-app'],
    quote: els?.testimonial,
  },
  reviewContext: 'landscaping websites',
  faqs: {
    heading: ['Landscaping websites,', 'answered.'],
    items: [
      { q: 'Do you only build for landscapers in Arizona?', a: 'No. We are based in Mesa, Arizona, and Easy Landscape Solutions is in Gilbert, but discovery and check-ins happen over video, so your location doesn’t change how the project runs.' },
      { q: 'Can my website show every project we have done?', a: 'Yes. For Easy Landscape Solutions we built 51 project pages and a drag-to-explore gallery. Each project gets its own page, which also gives Google more to rank.' },
      { q: 'Can customers send photos of their yard?', a: 'Yes. The quote form takes up to five photos and compresses them in the browser first, so a homeowner can send them straight from a phone without the upload failing.' },
      { q: 'Can customers sign estimates online?', a: 'Yes. Easy Landscape’s customers open their estimate from a text, sign it with a one-time code and can verify any signed document on the site. If your estimates come from other software, tell us what it is and we will tell you plainly whether it can be connected.' },
      { q: 'How long does a landscaping website take?', a: 'Most marketing sites ship in 3 to 5 weeks. A larger build with an app or customer portal takes longer. You get a written scope with a fixed timeline before any work starts.' },
      { q: 'Do I own the website?', a: 'Completely. Every line of code, every page and the hosting setup are handed to you on delivery. No monthly platform fee and no lock-in.' },
    ],
  },
  cta: {
    eyebrow: 'Landscaping websites · Booking now',
    title: <>Let&apos;s build a site<br />that <span className="serif-em" style={{ color: 'var(--accent)' }}>wins the job.</span></>,
    blurb: 'Tell us where you work and what you install. We will send back a plan and a timeline, usually within one business day.',
  },
  service: {
    name: 'Landscaping website design',
    serviceType: 'Website design for landscaping, hardscape and turf companies',
    audience: 'Landscaping companies',
    description,
  },
  related: [
    { href: '/web-design-gilbert', label: 'Web design in Gilbert' },
    { href: '/contractor-app-development', label: 'Apps for contractors' },
    { href: '/services/mobile-apps', label: 'Mobile app development' },
  ],
}

export default function LandscapingPage() {
  return <IndustryTemplate c={content} />
}

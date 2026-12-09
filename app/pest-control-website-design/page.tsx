import type { Metadata } from 'next'
import IndustryTemplate, { type IndustryContent } from '@/components/IndustryTemplate'
import { getProject } from '@/lib/projects'
import { openGraphBase } from '@/lib/metadata'

// An industry page: Sunstate has built sites for three pest-control companies,
// and pest-control searches are where the site already reaches page one. Every
// number here is a sum of facts recorded in lib/projects-data.ts; keep it so.

const PATH = '/pest-control-website-design'
const PAGE_URL = `https://sunstatedevworks.com${PATH}`

const description = 'Pest control website design from the developer behind Zona, Peak and Butter Pest Control: city pages, pest guides and estimate forms wired to your CRM.'

export const metadata: Metadata = {
  title: 'Pest Control Website Design',
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...openGraphBase,
    url: PAGE_URL,
    title: 'Pest Control Website Design | Sunstate DevWorks',
    description,
  },
}

const zona = getProject('zona-pest-solutions')

const content: IndustryContent = {
  path: PATH,
  crumb: 'Pest Control Websites',
  eyebrow: 'For pest control companies',
  h1: ['Pest control website design', 'that books service.'],
  intro: 'We have built websites for pest control companies in Scottsdale, Reno and St. George. We know what homeowners search for when they find a scorpion in the bathtub, and how to turn that search into a booked service call.',
  // Zona: 15 service-area pages. Peak and Butter: 12 city + 33 city-and-service each.
  // Pest guides: Zona 21, Peak 20, Butter 20.
  stats: [
    { n: '3', l: 'Pest control sites shipped' },
    { n: '105', l: 'City & service pages' },
    { n: '61', l: 'Pest guides written' },
    { n: '3', l: 'States: AZ, NV, UT' },
  ],
  why: {
    heading: ['One page per pest,', 'per city, per search.'],
    paragraphs: [
      'Homeowners don’t search for “pest control company.” They search for scorpion control in Scottsdale, termite inspection in Sparks, or ants in St. George. Each of those is a separate result on Google, and the company with a page that answers it is the one that gets the call.',
      'Most pest control websites are a template with one services page and a contact form, so they can’t show up for those searches. We build the structure your market actually searches for: a page for each city you cover, a page for each service in each city, and a guide for each pest, all linked together and marked up so Google understands what you do and where.',
      'Then we make the next step easy on a phone: click-to-call, a short estimate form that can take photos of the problem, and every request delivered straight to your CRM.',
    ],
  },
  features: {
    heading: ['Built from what works', 'for pest control.'],
    items: [
      { t: 'City & service-area pages', d: 'A page for every city and neighborhood you serve, plus service-in-city pages like rodent control in Reno, each with its own local copy.' },
      { t: 'Pest library', d: 'Guides for the pests your customers actually find, from bark scorpions to termites, with FAQ schema so Google can show your answers.' },
      { t: 'Pest finder & plan quiz', d: 'Interactive tools that help a visitor name the problem and recommend the right plan, then send the lead to your CRM.' },
      { t: 'Estimates from a phone', d: 'Photo upload, address autocomplete and click-to-call, with every request delivered to GoHighLevel or your CRM.' },
      { t: 'Your live Google rating', d: 'Your real rating and review count on every page, updated automatically, so new visitors see the proof first.' },
      { t: 'WordPress rescue', d: 'Move off a slow or hacked WordPress site without losing what already ranks: old URLs redirected, spam pages shut out.' },
      { t: 'Rank tracking from day one', d: 'Geo-grid scans that show where you appear across your service area, so you can see the site working.' },
      { t: 'Content your team can edit', d: 'A simple CMS for seasonal posts and specials, so publishing doesn’t wait on a developer.' },
    ],
  },
  extra: {
    label: 'Pest control SEO',
    heading: ['SEO that starts', 'with the site itself.'],
    paragraphs: [
      'Pest control SEO is mostly structure and proof. Google ranks the company whose site clearly answers “this pest, in this city,” loads fast on a phone, and shows that real customers trust it. Every one of our pest control builds is planned around that from the first page.',
      'Zona Pest Solutions’ owner says they went from invisible online to ranking in Scottsdale and Mesa within a few months. Butter Pest Control, a brand-new company with no reviews or search history, launched with 180 pages and rank tracking already running.',
    ],
    points: [
      { t: 'A page for every search', d: 'City pages, service-in-city pages and pest guides, so there is a page that matches what your customers type into Google.' },
      { t: 'Schema on every page', d: 'LocalBusiness, Service, FAQ and breadcrumb markup, so Google knows what you do, where you do it, and which questions each page answers.' },
      { t: 'Fast on phones', d: 'Hand-coded pages with pre-sized images and analytics that wait for the first tap, because most pest searches happen on a phone.' },
      { t: 'Search Console and rank tracking at launch', d: 'The sitemap submitted, Search Console set up and geo-grid rank checks running, so you can see where you show up across your service area.' },
    ],
  },
  work: {
    heading: ['Three pest control companies,', 'three markets.'],
    slugs: ['zona-pest-solutions', 'peak-pest-control', 'butter-pest-control'],
    quote: zona?.testimonial,
  },
  reviewContext: 'pest control websites',
  faqs: {
    heading: ['Pest control websites,', 'answered.'],
    items: [
      { q: 'Do you only build for pest control companies in Arizona?', a: 'No. We are based in Mesa, Arizona, and our pest control clients are in Arizona, Nevada and Utah. Discovery and check-ins happen over video, so your location doesn’t change how the project runs.' },
      { q: 'Can you move my site off WordPress without losing my rankings?', a: 'Yes. For Peak Pest Control in Sparks, Nevada we migrated 94 blog posts, permanently redirected about 147 old WordPress URLs and shut out roughly 550 injected spam pages, so the new site kept what was already ranking.' },
      { q: 'Will the website connect to my CRM?', a: 'Our pest control builds send every estimate request straight to GoHighLevel. If you use different software, tell us what it is and we will tell you plainly whether it can be connected.' },
      { q: 'Do you write the city pages and pest guides?', a: 'Yes. We write them with you, using your real service areas, treatments and plans, so every page is accurate and specific to your business rather than generic filler.' },
      { q: 'How long does a pest control website take?', a: 'Most marketing sites ship in 3 to 5 weeks. Larger builds with dozens of city and service pages can take longer. You get a fixed timeline in the written proposal before any work starts.' },
      { q: 'Do I own the website?', a: 'Completely. Every line of code, every page and the hosting setup are handed to you on delivery. No monthly platform fee and no lock-in.' },
    ],
  },
  cta: {
    eyebrow: 'Pest control websites · Booking now',
    title: <>Let&apos;s build a site<br />that <span className="serif-em" style={{ color: 'var(--accent)' }}>books service.</span></>,
    blurb: 'Tell us where you operate and what you treat. We will send back a plan and a timeline, usually within one business day.',
  },
  service: {
    name: 'Pest control website design',
    serviceType: 'Website design for pest control companies',
    audience: 'Pest control companies',
    description,
  },
  related: [
    { href: '/web-design-scottsdale', label: 'Web design in Scottsdale' },
    { href: '/web-design-mesa', label: 'Web design in Mesa' },
    { href: '/website-redesign', label: 'WordPress rebuilds' },
  ],
}

export default function PestControlPage() {
  return <IndustryTemplate c={content} />
}

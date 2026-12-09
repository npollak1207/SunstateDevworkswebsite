import type { Metadata } from 'next'
import IndustryTemplate, { type IndustryContent } from '@/components/IndustryTemplate'
import { getProject } from '@/lib/projects'
import { openGraphBase } from '@/lib/metadata'

// Specialty page for apps built for contractors and field-service companies:
// Con Gusto, BuildRIQ and the ELS Business App. Every number is a fact recorded
// in lib/projects-data.ts; keep it so.

const PATH = '/contractor-app-development'
const PAGE_URL = `https://sunstatedevworks.com${PATH}`

const description = 'Custom iOS and Android apps for contractors and field-service companies: estimates, e-signatures, bids, scheduling and AI takeoffs, from a Mesa, AZ studio.'

export const metadata: Metadata = {
  title: 'Contractor & Construction App Development',
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...openGraphBase,
    url: PAGE_URL,
    title: 'Contractor & Construction App Development | Sunstate DevWorks',
    description,
  },
}

const els = getProject('els-business-app')

const content: IndustryContent = {
  path: PATH,
  crumb: 'Contractor Apps',
  eyebrow: 'For contractors & field-service companies',
  h1: ['Contractor app development,', 'built around your crews.'],
  intro: 'We build the apps contractors run their day on: Con Gusto for Liberty Military Housing’s renovation work, BuildRIQ for general contractors and their subs, and the ELS Business App for a landscaping company in Gilbert. All three are live in the app stores.',
  // Con Gusto: ~350 active users, 10k+ housing units. ELS: about 20 hours a week saved.
  // Live in the stores: Con Gusto (App Store + Google Play), ELS (App Store), BuildRIQ (App Store).
  stats: [
    { n: '3', l: 'Field apps live in the stores' },
    { n: '~350', l: 'People using Con Gusto' },
    { n: '10k+', l: 'Housing units it covers' },
    { n: '20 hrs', l: 'Saved a week by one owner' },
  ],
  why: {
    heading: ['Five apps and a spreadsheet', 'is not a system.'],
    paragraphs: [
      'Most contracting businesses run on a patchwork: plans go out by email, bids come back in every format, the schedule lives in a spreadsheet and the estimate is in yet another app. Easy Landscape Solutions was running five different apps just to keep the business moving.',
      'Off-the-shelf software is built for the average company, so you end up working around it. A custom app is built around how your office and crews already work, from the first lead to the signed estimate to the finished job.',
      'Because it is yours, it can grow with you: new roles, new trades, a customer portal or AI that drafts the estimate from photos, without a per-seat fee that climbs every time you hire.',
    ],
  },
  features: {
    heading: ['Built from what works', 'in the field.'],
    items: [
      { t: 'Estimates to e-signature', d: 'Line items, discounts, tax and deposits, branded PDFs, and customers who sign from a link on their phone.' },
      { t: 'AI estimates & takeoffs', d: 'Crews add photos and notes and get priced line items back; plan sheets become material quantities by trade.' },
      { t: 'Bids by trade', d: 'Invite subs within their travel radius, see who viewed or declined, and compare every bid in one grid.' },
      { t: 'Schedules & job tracking', d: 'Shared calendars, Gantt schedules, site logs, change orders and punch lists, all tied to the job.' },
      { t: 'Works without signal', d: 'Changes made on a jobsite with no reception queue up and sync when the crew is back online.' },
      { t: 'Roles for everyone', d: 'Owners, office staff, project managers, crews and subcontractors each see what they need and nothing more.' },
      { t: 'Customer texting', d: 'Two-way texts with customers from inside the app, with consent tracking for carrier compliance.' },
      { t: 'iOS, Android and the web', d: 'Native apps for the field and a web dashboard for the office, on a backend we build and you own.' },
    ],
  },
  work: {
    heading: ['Three apps,', 'running real jobs.'],
    slugs: ['con-gusto', 'buildriq', 'els-business-app'],
    quote: els?.testimonial,
  },
  reviewContext: 'contractor websites and apps',
  faqs: {
    heading: ['Contractor apps,', 'answered.'],
    items: [
      { q: 'iPhone, Android, or both?', a: 'Either or both. Con Gusto runs on iOS and Android with a web dashboard; BuildRIQ and the ELS Business App are native iPhone and iPad apps. We recommend what fits your crews after the discovery call.' },
      { q: 'Will it work on a jobsite with no signal?', a: 'Yes. BuildRIQ and the ELS Business App queue changes made offline and sync them once the device is back online.' },
      { q: 'Can it connect to QuickBooks or the software we already use?', a: 'Often, yes. The ELS Business App exports expenses in a QuickBooks bank-upload format. Tell us what you use and we will tell you plainly whether it can be connected.' },
      { q: 'How long does it take to build a contractor app?', a: 'It depends on scope. A focused first version moves much faster than a full platform with roles, payments and a web dashboard. After the discovery call you get a written scope with a fixed timeline, so you know the launch date before we start.' },
      { q: 'What about the backend?', a: 'Included. We build the API, database, sign-in and integrations the app needs. Con Gusto runs on a FastAPI backend on AWS; the ELS Business App runs on Supabase.' },
      { q: 'Do we own the app?', a: 'Yes. You own the code and the store accounts, so you can bring development in-house later without starting over.' },
    ],
  },
  cta: {
    eyebrow: 'Contractor apps · Booking now',
    title: <>Let&apos;s build the app<br />your <span className="serif-em" style={{ color: 'var(--accent)' }}>crews will use.</span></>,
    blurb: 'Tell us how your jobs run today and where they get stuck. We will send back a plan and a timeline, usually within one business day.',
  },
  service: {
    name: 'Contractor app development',
    serviceType: 'Custom mobile app development for contractors and field-service companies',
    audience: 'Contractors and field-service companies',
    description,
  },
  related: [
    { href: '/services/mobile-apps', label: 'Mobile app development' },
    { href: '/services/ai-automation', label: 'AI & automation' },
    { href: '/landscaping-website-design', label: 'Landscaping websites' },
  ],
}

export default function ContractorAppsPage() {
  return <IndustryTemplate c={content} />
}

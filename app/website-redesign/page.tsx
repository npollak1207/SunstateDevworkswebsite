import type { Metadata } from 'next'
import IndustryTemplate, { type IndustryContent } from '@/components/IndustryTemplate'
import { openGraphBase } from '@/lib/metadata'

// Specialty page for redesigns and WordPress rebuilds, built on the Peak Pest
// Control migration and the Easy Landscape Solutions rebuild. Every number is
// a fact recorded in lib/projects-data.ts; keep it so.

const PATH = '/website-redesign'
const PAGE_URL = `https://sunstatedevworks.com${PATH}`

const description = 'Website redesign and WordPress rebuilds from a Mesa, AZ studio: slow, dated or hacked sites rebuilt in hand-coded Next.js, keeping the pages that rank.'

export const metadata: Metadata = {
  title: 'Website Redesign & WordPress Rebuilds',
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...openGraphBase,
    url: PAGE_URL,
    title: 'Website Redesign & WordPress Rebuilds | Sunstate DevWorks',
    description,
  },
}

const content: IndustryContent = {
  path: PATH,
  crumb: 'Website Redesign',
  eyebrow: 'Redesigns & WordPress rebuilds',
  h1: ['Website redesign,', 'without losing what ranks.'],
  intro: 'From our studio in Mesa, Arizona, we rebuild websites that have become slow, dated or hacked. You get a fast, hand-coded site that looks like the business you are today, and you keep the Google rankings and content you already earned.',
  // Peak Pest Control: ~147 legacy URLs redirected, 94 posts migrated, ~550 spam URLs shut out, 180 pages indexed.
  stats: [
    { n: '~147', l: 'Old URLs redirected' },
    { n: '94', l: 'Blog posts migrated' },
    { n: '~550', l: 'Spam pages shut out' },
    { n: '180', l: 'Pages indexed after' },
  ],
  why: {
    heading: ['A redesign can cost you', 'your rankings.'],
    paragraphs: [
      'Most redesigns change the look and quietly break everything Google knew about the old site. Page addresses change without redirects, blog posts get left behind, and the pages that brought in calls simply disappear. Traffic drops, and nobody connects it to the launch.',
      'We start with a map of every URL on your current site and decide, page by page, what moves, what merges and what goes. Everything worth keeping comes over, and every old address points permanently to its new home.',
      'Then the new site is built by hand, without a theme or a stack of plugins, so it is fast and there is nothing left to patch.',
    ],
  },
  features: {
    heading: ['What a rebuild', 'includes.'],
    items: [
      { t: 'A full URL map', d: 'Every page on your current site accounted for, with permanent redirects so links and rankings carry over.' },
      { t: 'Content migration', d: 'Blog posts, service pages and images moved across and cleaned up, not retyped or lost.' },
      { t: 'Hacked-site cleanup', d: 'Injected spam pages shut out with noindex, and old WordPress admin paths answered with 410 Gone.' },
      { t: 'A new design, coded by hand', d: 'A custom design built in Next.js, with no theme, page builder or plugins to keep updated.' },
      { t: 'Faster pages', d: 'Pre-built responsive images, an inlined logo for a fast first paint, and analytics that wait for the first tap.' },
      { t: 'Search markup', d: 'LocalBusiness, Service, FAQ and breadcrumb schema and a fresh sitemap submitted to Google.' },
      { t: 'Forms that reach you', d: 'Estimate and contact forms wired to your CRM or inbox, with spam protection built in.' },
      { t: 'Your live Google rating', d: 'Your real rating and review count on the page, refreshed automatically, so the new site shows your proof.' },
    ],
  },
  extra: {
    label: 'Leaving WordPress',
    heading: ['Why we rebuild', 'instead of patching.'],
    paragraphs: [
      'A typical WordPress site depends on a theme and a long list of plugins, each updated on its own schedule. When one falls behind, the site slows down, breaks, or becomes the way in for spam. Peak Pest Control came to us after hundreds of gambling-spam pages had been injected into their WordPress install.',
      'We rebuilt Peak’s site in Next.js, carried over 94 blog posts, redirected about 147 old URLs and sent roughly 550 spam URLs to a noindex page. The new site has 180 pages indexed and shows their 4.8-star rating from 928 Google reviews on every page.',
      'It doesn’t have to be WordPress. Easy Landscape Solutions’ site was static HTML until we rebuilt it in Next.js in May 2026, with a 51-project portfolio, city pages and an e-sign portal.',
    ],
  },
  work: {
    heading: ['Two rebuilds,', 'nothing lost.'],
    slugs: ['peak-pest-control', 'easy-landscape-solutions'],
    quote: {
      body: 'Our old site did nothing for us. Sunstate rebuilt it from scratch and now it actually looks like the professional operation we are. It loads instantly and customers have a much easier time reaching us.',
      name: 'Aspen C.',
      role: 'Owner, Peak Pest Control',
    },
  },
  reviewContext: 'website redesigns',
  faqs: {
    heading: ['Website redesigns,', 'answered.'],
    items: [
      { q: 'Will I lose my Google rankings if I redesign my website?', a: 'Not if the move is planned. We map every existing URL, keep the content that ranks and redirect each old address permanently to its new page. That is how Peak Pest Control’s rebuild kept what was already working.' },
      { q: 'Can you fix a hacked WordPress site?', a: 'We rebuild it rather than patch it. For Peak Pest Control we moved the real content to a new Next.js site and shut out about 550 injected spam URLs, so there was no old install left to reinfect.' },
      { q: 'What if my current site isn’t on WordPress?', a: 'The process is the same: we map every page, move the content worth keeping and redirect the old URLs. Easy Landscape Solutions’ site was static HTML before we rebuilt it.' },
      { q: 'Can I still edit the site myself?', a: 'Yes. We can add a simple CMS for your blog and the pages you update often, so publishing doesn’t wait on a developer.' },
      { q: 'How long does a redesign take?', a: 'Most marketing sites ship in 3 to 5 weeks, and larger web apps or full redesigns typically run 6 to 10 weeks. You get a written scope with a fixed timeline before any work starts.' },
      { q: 'Do I own the new site?', a: 'Completely. Every line of code, every page and the hosting setup are handed to you on delivery. No monthly platform fee and no lock-in.' },
    ],
  },
  cta: {
    eyebrow: 'Website redesigns · Booking now',
    title: <>Let&apos;s rebuild it<br /><span className="serif-em" style={{ color: 'var(--accent)' }}>the right way.</span></>,
    blurb: 'Send us your current site and what isn’t working. We will send back a plan and a timeline, usually within one business day.',
  },
  service: {
    name: 'Website redesign',
    serviceType: 'Website redesign and WordPress migration',
    audience: 'Small and midsize businesses',
    description,
  },
  related: [
    { href: '/services/web-development', label: 'Custom web development' },
    { href: '/web-design-mesa', label: 'Web design in Mesa' },
    { href: '/web-design-phoenix', label: 'Web design in Phoenix' },
  ],
}

export default function WebsiteRedesignPage() {
  return <IndustryTemplate c={content} />
}

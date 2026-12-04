import type { Metadata } from 'next'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { Arrow, SectionLabel, CTASection } from '@/components/editorial'
import ProjectCard, { ProjectCardStyles } from '@/components/work/ProjectCard'
import SiteReviewOffer from '@/components/SiteReviewOffer'
import { getProject, type Project } from '@/lib/projects'
import { openGraphBase } from '@/lib/metadata'

// An industry page: Sunstate has built sites for three pest-control companies,
// and pest-control searches are where the site already reaches page one. Every
// number here is a sum of facts recorded in lib/projects-data.ts; keep it so.

const SITE = 'https://sunstatedevworks.com'
const PATH = '/pest-control-website-design'
const PAGE_URL = `${SITE}${PATH}`

const description = 'Website design for pest control companies, from the developer behind Zona Pest Solutions, Peak Pest Control and Butter Pest Control: city and service pages, pest guides and estimate forms wired to your CRM. You own the code.'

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

const PEST_SLUGS = ['zona-pest-solutions', 'peak-pest-control', 'butter-pest-control']
const projects = PEST_SLUGS.map(getProject).filter((p): p is Project => Boolean(p))
const zona = getProject('zona-pest-solutions')

// Zona: 15 service-area pages. Peak and Butter: 12 city + 33 city-and-service each.
// Pest guides: Zona 21, Peak 20, Butter 20.
const stats = [
  { n: '3', l: 'Pest control sites shipped' },
  { n: '105', l: 'City & service pages' },
  { n: '61', l: 'Pest guides written' },
  { n: '3', l: 'States: AZ, NV, UT' },
]

const overview = [
  'Homeowners don’t search for “pest control company.” They search for scorpion control in Scottsdale, termite inspection in Sparks, or ants in St. George. Each of those is a separate result on Google, and the company with a page that answers it is the one that gets the call.',
  'Most pest control websites are a template with one services page and a contact form, so they can’t show up for those searches. We build the structure your market actually searches for: a page for each city you cover, a page for each service in each city, and a guide for each pest, all linked together and marked up so Google understands what you do and where.',
  'Then we make the next step easy on a phone: click-to-call, a short estimate form that can take photos of the problem, and every request delivered straight to your CRM.',
]

const features = [
  { t: 'City & service-area pages', d: 'A page for every city and neighborhood you serve, plus service-in-city pages like rodent control in Reno, each with its own local copy.' },
  { t: 'Pest library', d: 'Guides for the pests your customers actually find, from bark scorpions to termites, with FAQ schema so Google can show your answers.' },
  { t: 'Pest finder & plan quiz', d: 'Interactive tools that help a visitor name the problem and recommend the right plan, then send the lead to your CRM.' },
  { t: 'Estimates from a phone', d: 'Photo upload, address autocomplete and click-to-call, with every request delivered to GoHighLevel or your CRM.' },
  { t: 'Your live Google rating', d: 'Your real rating and review count on every page, updated automatically, so new visitors see the proof first.' },
  { t: 'WordPress rescue', d: 'Move off a slow or hacked WordPress site without losing what already ranks: old URLs redirected, spam pages shut out.' },
  { t: 'Rank tracking from day one', d: 'Geo-grid scans that show where you appear across your service area, so you can see the site working.' },
  { t: 'Content your team can edit', d: 'A simple CMS for seasonal posts and specials, so publishing doesn’t wait on a developer.' },
]

const faqs = [
  { q: 'Do you only build for pest control companies in Arizona?', a: 'No. We are based in Mesa, Arizona, and our pest control clients are in Arizona, Nevada and Utah. Discovery and check-ins happen over video, so your location doesn’t change how the project runs.' },
  { q: 'Can you move my site off WordPress without losing my rankings?', a: 'Yes. For Peak Pest Control in Sparks, Nevada we migrated 94 blog posts, permanently redirected about 147 old WordPress URLs and shut out roughly 550 injected spam pages, so the new site kept what was already ranking.' },
  { q: 'Will the website connect to my CRM?', a: 'Our pest control builds send every estimate request straight to GoHighLevel. If you use different software, tell us what it is and we will tell you plainly whether it can be connected.' },
  { q: 'Do you write the city pages and pest guides?', a: 'Yes. We write them with you, using your real service areas, treatments and plans, so every page is accurate and specific to your business rather than generic filler.' },
  { q: 'How long does a pest control website take?', a: 'Most marketing sites ship in 3 to 5 weeks. Larger builds with dozens of city and service pages can take longer. You get a fixed timeline in the written proposal before any work starts.' },
  { q: 'Do I own the website?', a: 'Completely. Every line of code, every page and the hosting setup are handed to you on delivery. No monthly platform fee and no lock-in.' },
]

const h2 = { fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.03em', color: 'var(--ink)' } as const

export default function PestControlPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Pest Control Website Design', item: PAGE_URL },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'Pest control website design',
        serviceType: 'Website design for pest control companies',
        url: PAGE_URL,
        description,
        provider: { '@id': `${SITE}/#business` },
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', name: 'Pest control companies' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(128px, 20vh, 200px) clamp(20px, 5vw, 44px) clamp(56px, 9vh, 96px)' }}>
        <div className="grid-bg" aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.5, maskImage: 'radial-gradient(ellipse at 72% 0%, #000, transparent 72%)', WebkitMaskImage: 'radial-gradient(ellipse at 72% 0%, #000, transparent 72%)' }} />
        <div aria-hidden style={{ position: 'absolute', top: '-24%', right: '-8%', width: 620, height: 620, borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,78,35,0.14) 0%, transparent 62%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
          <Reveal now>
            <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 26, flexWrap: 'wrap' }}>
              <Link href="/" className="u-link" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>Home</Link>
              <span style={{ color: 'var(--faint)', fontSize: 11 }}>/</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--accent-deep)' }}>Pest Control Websites</span>
            </nav>
          </Reveal>
          <Reveal now delay={0.05}>
            <p className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
              For pest control companies
            </p>
          </Reveal>
          <Reveal now fade={false} delay={0.1}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px, 6.6vw, 92px)', lineHeight: 0.95, letterSpacing: '-0.035em', color: 'var(--ink)', marginBottom: 28, maxWidth: 1000 }}>
              Pest control website design <span className="serif-em" style={{ color: 'var(--accent)' }}>that books service.</span>
            </h1>
          </Reveal>
          <Reveal now fade={false} delay={0.15}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.7vw, 20px)', lineHeight: 1.6, color: 'var(--muted)', maxWidth: 660, marginBottom: 40 }}>
              We have built websites for pest control companies in Scottsdale, Reno and St. George. We know what homeowners search for when they find a scorpion in the bathtub, and how to turn that search into a booked service call.
            </p>
          </Reveal>
          <Reveal now delay={0.2}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 'clamp(44px, 7vh, 72px)' }}>
              <Link href="/contact" className="btn btn-primary">Start a Project <span className="btn-arrow"><Arrow s={15} /></span></Link>
              <a href="#free-review" className="btn btn-ghost">Get a free site review</a>
            </div>
          </Reveal>
          <Reveal now delay={0.25}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', borderTop: '1px solid var(--line)' }}>
              {stats.map((s, i) => (
                <div key={s.l} style={{ padding: '22px 20px 4px', paddingLeft: i === 0 ? 0 : 20, borderLeft: i === 0 ? 'none' : '1px solid var(--line)' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(30px, 3.4vw, 44px)', letterSpacing: '-0.03em', color: 'var(--ink)', lineHeight: 1, marginBottom: 8 }}>{s.n}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--faint)' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview */}
      <section style={{ padding: 'clamp(72px, 10vh, 120px) clamp(20px, 5vw, 44px)', borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'start' }}>
          <div>
            <Reveal><SectionLabel index="01">Why it matters</SectionLabel></Reveal>
            <Reveal delay={0.05}>
              <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)' }}>
                One page per pest, <span className="serif-em">per city, per search.</span>
              </h2>
            </Reveal>
          </div>
          <div>
            {overview.map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.05}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.5vw, 18px)', lineHeight: 1.75, color: 'var(--ink-2)', marginBottom: 22 }}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's in it */}
      <section style={{ padding: 'clamp(80px, 11vh, 140px) clamp(20px, 5vw, 44px)', background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal><SectionLabel index="02">What we build</SectionLabel></Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2, fontSize: 'clamp(30px, 4.6vw, 60px)', marginBottom: 52, maxWidth: 760 }}>
              Built from what works <span className="serif-em">for pest control.</span>
            </h2>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))', gap: 'clamp(28px, 3vw, 44px)' }}>
            {features.map((f, i) => (
              <Reveal key={f.t} delay={(i % 4) * 0.06}>
                <div style={{ borderTop: '2px solid var(--ink)', paddingTop: 22 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 10 }}>{f.t}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.65, color: 'var(--muted)' }}>{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The work */}
      <section style={{ padding: 'clamp(80px, 11vh, 140px) clamp(20px, 5vw, 44px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal><SectionLabel index="03">The work</SectionLabel></Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)', marginBottom: 44, maxWidth: 820 }}>
              Three pest control companies, <span className="serif-em">three markets.</span>
            </h2>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 3vw, 40px)' }}>
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={0.05}>
                <ProjectCard p={p} flip={i % 2 === 1} as="h3" />
              </Reveal>
            ))}
          </div>
          <ProjectCardStyles />

          {zona?.testimonial && (
            <Reveal delay={0.05}>
              <figure style={{ margin: 'clamp(48px, 7vh, 80px) auto 0', maxWidth: 820, textAlign: 'center' }}>
                <blockquote style={{ margin: 0, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(22px, 2.8vw, 32px)', lineHeight: 1.35, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                  “{zona.testimonial.body}”
                </blockquote>
                <figcaption style={{ marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                  {zona.testimonial.name} · {zona.testimonial.role}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      <SiteReviewOffer context="pest control websites" />

      {/* FAQ */}
      <section style={{ padding: 'clamp(72px, 10vh, 130px) clamp(20px, 5vw, 44px)', borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Reveal><SectionLabel index="04">Questions</SectionLabel></Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)', marginBottom: 40 }}>
              Pest control websites, <span className="serif-em">answered.</span>
            </h2>
          </Reveal>
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {faqs.map((f, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div style={{ padding: '24px 0', borderBottom: '1px solid var(--line)' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(17px, 2vw, 21px)', letterSpacing: '-0.01em', color: 'var(--ink)', marginBottom: 10 }}>{f.q}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15.5, lineHeight: 1.7, color: 'var(--muted)', maxWidth: 720 }}>{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Pest control websites · Booking now"
        title={<>Let&apos;s build a site<br />that <span className="serif-em" style={{ color: 'var(--accent)' }}>books service.</span></>}
        blurb="Tell us where you operate and what you treat. We will send back a plan and a timeline, usually within one business day."
      />
    </>
  )
}

import type { ReactNode } from 'react'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { Arrow, SectionLabel, CTASection } from '@/components/editorial'
import ProjectCard, { ProjectCardStyles } from '@/components/work/ProjectCard'
import SiteReviewOffer from '@/components/SiteReviewOffer'
import { getProject, type Project } from '@/lib/projects'
import { INDUSTRIES } from '@/lib/industries'

// The layout shared by the specialty pages (pest control, landscaping, pressure
// washing, contractor apps, redesigns). Each page passes its own copy; every
// number in that copy must be a sum of facts recorded in lib/projects-data.ts.

const SITE = 'https://sunstatedevworks.com'

type Pair = [string, string]

export type IndustryContent = {
  path: string
  crumb: string
  eyebrow: string
  h1: Pair
  intro: string
  stats: { n: string; l: string }[]
  why: { heading: Pair; paragraphs: string[] }
  features: { heading: Pair; items: { t: string; d: string }[] }
  /** An optional extra section after the features (e.g. how SEO is built in). */
  extra?: { label: string; heading: Pair; paragraphs: string[]; points?: { t: string; d: string }[] }
  work: { heading: Pair; slugs: string[]; quote?: { body: string; name: string; role: string } }
  reviewContext: string
  faqs: { heading: Pair; items: { q: string; a: string }[] }
  cta: { eyebrow: string; title: ReactNode; blurb: string }
  service: { name: string; serviceType: string; audience: string; description: string }
  /** Related services and city pages, linked in the copy under the work. */
  related?: { href: string; label: string }[]
}

const h2 = { fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.03em', color: 'var(--ink)' } as const
const pad = (n: number) => String(n).padStart(2, '0')

export default function IndustryTemplate({ c }: { c: IndustryContent }) {
  const url = `${SITE}${c.path}`
  const projects = c.work.slugs.map(getProject).filter((p): p is Project => Boolean(p))
  const others = INDUSTRIES.filter((i) => i.href !== c.path)
  let n = 0
  const next = () => pad(++n)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: c.service.name, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: c.service.name,
        serviceType: c.service.serviceType,
        url,
        description: c.service.description,
        provider: { '@id': `${SITE}/#business` },
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', name: c.service.audience },
      },
      {
        '@type': 'FAQPage',
        mainEntity: c.faqs.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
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
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--accent-deep)' }}>{c.crumb}</span>
            </nav>
          </Reveal>
          <Reveal now delay={0.05}>
            <p className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
              {c.eyebrow}
            </p>
          </Reveal>
          <Reveal now fade={false} delay={0.1}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px, 6.6vw, 92px)', lineHeight: 0.95, letterSpacing: '-0.035em', color: 'var(--ink)', marginBottom: 28, maxWidth: 1000 }}>
              {c.h1[0]} <span className="serif-em" style={{ color: 'var(--accent)' }}>{c.h1[1]}</span>
            </h1>
          </Reveal>
          <Reveal now fade={false} delay={0.15}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.7vw, 20px)', lineHeight: 1.6, color: 'var(--muted)', maxWidth: 660, marginBottom: 40 }}>
              {c.intro}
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
              {c.stats.map((s, i) => (
                <div key={s.l} style={{ padding: '22px 20px 4px', paddingLeft: i === 0 ? 0 : 20, borderLeft: i === 0 ? 'none' : '1px solid var(--line)' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(30px, 3.4vw, 44px)', letterSpacing: '-0.03em', color: 'var(--ink)', lineHeight: 1, marginBottom: 8 }}>{s.n}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--faint)' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why it matters */}
      <section style={{ padding: 'clamp(72px, 10vh, 120px) clamp(20px, 5vw, 44px)', borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'start' }}>
          <div>
            <Reveal><SectionLabel index={next()}>Why it matters</SectionLabel></Reveal>
            <Reveal delay={0.05}>
              <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)' }}>
                {c.why.heading[0]} <span className="serif-em">{c.why.heading[1]}</span>
              </h2>
            </Reveal>
          </div>
          <div>
            {c.why.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.05}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.5vw, 18px)', lineHeight: 1.75, color: 'var(--ink-2)', marginBottom: 22 }}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we build */}
      <section style={{ padding: 'clamp(80px, 11vh, 140px) clamp(20px, 5vw, 44px)', background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal><SectionLabel index={next()}>What we build</SectionLabel></Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2, fontSize: 'clamp(30px, 4.6vw, 60px)', marginBottom: 52, maxWidth: 760 }}>
              {c.features.heading[0]} <span className="serif-em">{c.features.heading[1]}</span>
            </h2>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))', gap: 'clamp(28px, 3vw, 44px)' }}>
            {c.features.items.map((f, i) => (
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

      {/* Extra section */}
      {c.extra && (
        <section style={{ padding: 'clamp(72px, 10vh, 120px) clamp(20px, 5vw, 44px)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'start' }}>
            <div>
              <Reveal><SectionLabel index={next()}>{c.extra.label}</SectionLabel></Reveal>
              <Reveal delay={0.05}>
                <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)' }}>
                  {c.extra.heading[0]} <span className="serif-em">{c.extra.heading[1]}</span>
                </h2>
              </Reveal>
            </div>
            <div>
              {c.extra.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.08 + i * 0.05}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.5vw, 18px)', lineHeight: 1.75, color: 'var(--ink-2)', marginBottom: 22 }}>{p}</p>
                </Reveal>
              ))}
              {c.extra.points && (
                <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', borderTop: '1px solid var(--line)' }}>
                  {c.extra.points.map((pt, i) => (
                    <Reveal key={pt.t} delay={0.05 + i * 0.04}>
                      <li style={{ padding: '18px 0', borderBottom: '1px solid var(--line)' }}>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-0.015em', color: 'var(--ink)', marginBottom: 6 }}>{pt.t}</h3>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.65, color: 'var(--muted)' }}>{pt.d}</p>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* The work */}
      <section style={{ padding: 'clamp(80px, 11vh, 140px) clamp(20px, 5vw, 44px)', borderTop: c.extra ? '1px solid var(--line)' : undefined }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal><SectionLabel index={next()}>The work</SectionLabel></Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)', marginBottom: 44, maxWidth: 820 }}>
              {c.work.heading[0]} <span className="serif-em">{c.work.heading[1]}</span>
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

          {c.work.quote && (
            <Reveal delay={0.05}>
              <figure style={{ margin: 'clamp(48px, 7vh, 80px) auto 0', maxWidth: 820, textAlign: 'center' }}>
                <blockquote style={{ margin: 0, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(22px, 2.8vw, 32px)', lineHeight: 1.35, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                  “{c.work.quote.body}”
                </blockquote>
                <figcaption style={{ marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                  {c.work.quote.name} · {c.work.quote.role}
                </figcaption>
              </figure>
            </Reveal>
          )}

          {c.related && c.related.length > 0 && (
            <Reveal delay={0.05}>
              <p style={{ margin: 'clamp(40px, 6vh, 64px) auto 0', maxWidth: 820, textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.7, color: 'var(--muted)' }}>
                Related:{' '}
                {c.related.map((r, i) => (
                  <span key={r.href}>
                    {i > 0 && ' · '}
                    <Link href={r.href} className="u-link" style={{ color: 'var(--ink)', fontWeight: 600 }}>{r.label}</Link>
                  </span>
                ))}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <SiteReviewOffer context={c.reviewContext} />

      {/* FAQ */}
      <section style={{ padding: 'clamp(72px, 10vh, 130px) clamp(20px, 5vw, 44px)', borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Reveal><SectionLabel index={next()}>Questions</SectionLabel></Reveal>
          <Reveal delay={0.05}>
            <h2 style={{ ...h2, fontSize: 'clamp(28px, 4.2vw, 52px)', marginBottom: 40 }}>
              {c.faqs.heading[0]} <span className="serif-em">{c.faqs.heading[1]}</span>
            </h2>
          </Reveal>
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {c.faqs.items.map((f, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div style={{ padding: '24px 0', borderBottom: '1px solid var(--line)' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(17px, 2vw, 21px)', letterSpacing: '-0.01em', color: 'var(--ink)', marginBottom: 10 }}>{f.q}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15.5, lineHeight: 1.7, color: 'var(--muted)', maxWidth: 720 }}>{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* The other specialty pages */}
          <Reveal delay={0.05}>
            <p style={{ marginTop: 40, fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.8, color: 'var(--muted)' }}>
              See also:{' '}
              {others.map((o, i) => (
                <span key={o.href}>
                  {i > 0 && ' · '}
                  <Link href={o.href} className="u-link" style={{ color: 'var(--ink)' }}>{o.title}</Link>
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection eyebrow={c.cta.eyebrow} title={c.cta.title} blurb={c.cta.blurb} />
    </>
  )
}

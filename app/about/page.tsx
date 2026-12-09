import type { Metadata } from 'next'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import { SectionLabel, CTASection } from '@/components/editorial'
import { openGraphBase } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'About Our Mesa, AZ Web Design Studio',
  description: 'Sunstate DevWorks is a design and engineering studio in Mesa, Arizona, founded by developer Nick Pollak. Custom web, mobile, branding and AI, with 100% code ownership and no lock-in.',
  alternates: { canonical: 'https://sunstatedevworks.com/about' },
  openGraph: {
    ...openGraphBase,
    url: 'https://sunstatedevworks.com/about',
    title: 'About the Studio | Sunstate DevWorks',
    description: 'A boutique design and engineering studio in Mesa, Arizona. Custom web, mobile, branding and AI, with 100% code ownership.',
  },
}

const story = [
  'We started Sunstate DevWorks because we were tired of watching clients get burned by agencies that handed them locked-down WordPress installs and disappeared the moment the invoice cleared.',
  'So we flipped the model. Every line of code we write is yours. Every site we host, we built. When something breaks, there is no phone tree; you text us directly.',
  'We work across web, mobile, branding and AI. Most studios make you hire three vendors for that. We do not. One relationship, one point of contact, complete accountability.',
  'We are based in Mesa, Arizona. Not a co-working space with a foosball table and six interns, but an actual technical studio that ships real products.',
]

const founder = [
  'Every website, app and integration Sunstate ships is built by me, from the first discovery call through launch day and the fixes after it. When you call or text about your project, you reach the person who wrote it, not an account manager.',
  'Design and ad campaigns are handled by a small team that works directly with me. Each piece gets a specialist, and one person stays accountable for all of it.',
]

const values = [
  { title: 'Ownership first', desc: 'We never lock you into proprietary tools. You own 100% of the code, the domain, and every deliverable.' },
  { title: 'No bloat', desc: 'No WordPress, no page builders, no drag-and-drop shortcuts. Just clean, performant, hand-written code.' },
  { title: 'Radical transparency', desc: 'No surprises. Scope and timeline are documented up front, progress is visible every week, and we say no when we should.' },
  { title: 'Local & accountable', desc: 'Based in Mesa, Arizona. Not a remote farm or an offshore agency. A real team you can reach directly.' },
]

const stack = [
  { cat: 'Web', items: ['Next.js', 'React', 'HTML/CSS', 'TypeScript', 'Node.js'] },
  { cat: 'Mobile', items: ['SwiftUI', 'React Native', 'Expo', 'Xcode'] },
  { cat: 'Backend', items: ['Laravel', 'Supabase', 'PostgreSQL', 'REST APIs'] },
  { cat: 'AI & Tools', items: ['Claude API', 'OpenAI', 'Automation', 'n8n'] },
  { cat: 'Design', items: ['Figma', 'Brand Identity', 'Motion Graphics', 'Adobe CC'] },
  { cat: 'Infra', items: ['Cloudflare', 'NVMe Hosting', 'CI/CD', 'SSL/DNS'] },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(128px, 20vh, 200px) clamp(20px, 5vw, 44px) clamp(56px, 9vh, 96px)' }}>
        <div className="grid-bg" aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.5, maskImage: 'radial-gradient(ellipse at 78% 10%, #000, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 78% 10%, #000, transparent 70%)' }} />
        <div aria-hidden style={{ position: 'absolute', top: '-20%', right: '-6%', width: 620, height: 620, borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,78,35,0.14) 0%, transparent 62%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'center' }} className="about-hero">
          <div>
            <Reveal now>
              <p className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
                About the studio
              </p>
            </Reveal>
            <Reveal now fade={false} delay={0.05}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(44px, 7vw, 96px)', lineHeight: 0.93, letterSpacing: '-0.035em', color: 'var(--ink)', marginBottom: 28, maxWidth: 640 }}>
                Built different.{' '}<br /><span className="serif-em" style={{ color: 'var(--accent)' }}>On purpose.</span>
              </h1>
            </Reveal>
            <Reveal now fade={false} delay={0.1}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.7vw, 20px)', lineHeight: 1.6, color: 'var(--muted)', maxWidth: 560 }}>
                Sunstate DevWorks is a boutique design and engineering studio in Mesa, Arizona. We design and build custom digital products: websites, mobile apps, brands and AI tools for businesses that need serious digital infrastructure.
              </p>
            </Reveal>
          </div>
          <Reveal now fade={false} delay={0.1} className="about-img">
            <Image src="/about.png" alt="Sunstate DevWorks" width={520} height={520} style={{ objectFit: 'contain', opacity: 0.95, maxWidth: '100%', height: 'auto' }} />
          </Reveal>
        </div>
      </section>

      {/* Founder: who a client actually works with */}
      <section style={{ padding: 'clamp(8px, 2vh, 24px) clamp(20px, 5vw, 44px) clamp(72px, 11vh, 130px)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.2fr)', gap: 'clamp(36px, 6vw, 88px)', alignItems: 'center' }} className="founder-grid">
          <Reveal>
            <figure style={{ margin: 0 }}>
              <Image src="/team/nick-pollak.webp" alt="Nick Pollak, founder and lead developer of Sunstate DevWorks, in the Arizona desert" width={960} height={1200}
                sizes="(max-width: 860px) 92vw, 440px" style={{ width: '100%', height: 'auto', borderRadius: 4, border: '1px solid var(--line)', display: 'block' }} />
              <figcaption style={{ marginTop: 14, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--faint)' }}>
                Nick Pollak · Founder &amp; lead developer
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <Reveal><SectionLabel index="01">Who you&apos;ll work with</SectionLabel></Reveal>
            <Reveal delay={0.05}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(34px, 4.6vw, 60px)', lineHeight: 0.98, letterSpacing: '-0.03em', color: 'var(--ink)', marginBottom: 26 }}>
                Hi, I&apos;m Nick.<br /><span className="serif-em" style={{ color: 'var(--accent)' }}>I write the code.</span>
              </h2>
            </Reveal>
            {founder.map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.04}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.75, color: 'var(--muted)', marginBottom: 18, maxWidth: 560 }}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: 'clamp(72px, 11vh, 130px) clamp(20px, 5vw, 44px)', background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <Reveal><SectionLabel index="02">The story</SectionLabel></Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {story.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p style={{ fontFamily: i === 0 ? 'var(--font-serif)' : 'var(--font-body)', fontStyle: i === 0 ? 'italic' : 'normal', fontSize: i === 0 ? 'clamp(22px, 3vw, 30px)' : 17, lineHeight: i === 0 ? 1.4 : 1.8, color: i === 0 ? 'var(--ink)' : 'var(--muted)', letterSpacing: i === 0 ? '-0.01em' : 0 }}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: 'clamp(80px, 11vh, 140px) clamp(20px, 5vw, 44px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal><SectionLabel index="03">How we operate</SectionLabel></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div style={{ padding: 'clamp(30px, 3vw, 42px)', borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)', minHeight: 210, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent-deep)', marginBottom: 'clamp(24px, 4vh, 44px)' }}>0{i + 1}</span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 21, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 12 }}>{v.title}</h2>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.65, color: 'var(--muted)' }}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section style={{ padding: 'clamp(72px, 11vh, 130px) clamp(20px, 5vw, 44px)', background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal><SectionLabel index="04">Tech stack</SectionLabel></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 'clamp(24px, 3vw, 40px)' }}>
            {stack.map((s, i) => (
              <Reveal key={s.cat} delay={i * 0.05}>
                <div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent-deep)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>{s.cat}</p>
                  {s.items.map((item) => <p key={item} style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 15, color: 'var(--ink-2)', marginBottom: 8 }}>{item}</p>)}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Mesa, Arizona"
        title={<>Sound like a fit?<br /><span className="serif-em" style={{ color: 'var(--accent)' }}>Let&apos;s find out.</span></>}
        blurb="Tell us what you are building. We will send back a plan and a timeline, usually within one business day."
      />

      <style>{`
        @media (max-width: 860px) {
          .founder-grid { grid-template-columns: 1fr !important; }
          .founder-grid figure { max-width: 420px; }
        }
        @media (max-width: 900px) {
          .about-hero { grid-template-columns: 1fr !important; }
          .about-img { display: none !important; }
        }
      `}</style>
    </>
  )
}

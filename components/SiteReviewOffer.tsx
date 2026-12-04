'use client'
import { useState } from 'react'
import Reveal from './Reveal'
import { trackEvent } from '@/lib/gtag'

// A low-commitment way in for visitors who aren't ready for a call: send a URL,
// get a short recorded video review back. Posts to /api/contact as kind
// 'review', so it gets the same spam screening, escaping and honeypot.

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Accepts "acme.com" as well as full URLs; returns null if it isn't a site.
function normalizeSite(raw: string): string | null {
  const v = raw.trim()
  if (!v) return null
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
    return u.hostname.includes('.') ? u.href.replace(/\/$/, '') : null
  } catch {
    return null
  }
}

export default function SiteReviewOffer({ context }: { context?: string }) {
  const [form, setForm] = useState({ name: '', email: '', site: '' })
  const [hp, setHp] = useState('') // honeypot: humans never see or fill it
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [invalid, setInvalid] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const site = normalizeSite(form.site)
    if (form.name.trim().length < 2 || !emailRegex.test(form.email.trim()) || !site) {
      setInvalid(true)
      return
    }
    setStatus('sending')
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'review',
          name: form.name,
          email: form.email,
          site,
          service: 'Free video site review',
          message: `Please send me a free video review of ${site}${context ? ` (from the ${context} page)` : ''}.`,
          _hp: hp,
        }),
      })
      setStatus(r.ok ? 'done' : 'error')
      if (r.ok) trackEvent('generate_lead', { form: 'site_review', page: context || 'unknown' })
    } catch {
      setStatus('error')
    }
  }

  const input: React.CSSProperties = {
    width: '100%', background: 'var(--card)', border: '1px solid var(--line-2)', borderRadius: 3,
    padding: '13px 14px', color: 'var(--ink)', fontFamily: 'var(--font-body)', fontSize: 15, outline: 'none', boxSizing: 'border-box',
  }
  const label: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 7, display: 'block' }

  return (
    <section id="free-review" style={{ padding: 'clamp(64px, 9vh, 110px) clamp(20px, 5vw, 44px)', background: 'var(--paper-2)', borderTop: '1px solid var(--line)' }}>
      <div className="sro-grid" style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 80px)', alignItems: 'center' }}>
        <Reveal>
          <div>
            <p className="eyebrow" style={{ marginBottom: 18, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
              Not ready for a call?
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(32px, 4.4vw, 56px)', lineHeight: 0.98, letterSpacing: '-0.03em', color: 'var(--ink)', marginBottom: 20 }}>
              Get a free video review <span className="serif-em" style={{ color: 'var(--accent)' }}>of your website.</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.7, color: 'var(--muted)', marginBottom: 22, maxWidth: 500 }}>
              Send us your site and Nick will record a short video walking through what is slowing it down, what may be costing you leads, and what he would fix first. No call, no pitch, no obligation.
            </p>
            <div style={{ display: 'flex', gap: 'clamp(14px, 3vw, 28px)', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.04em', color: 'var(--faint)' }}>
              <span>◐ About 5 minutes</span>
              <span>◐ Within 2 business days</span>
              <span>◐ Free</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          {status === 'done' ? (
            <div style={{ background: 'var(--card)', border: '1px solid var(--accent-line)', borderRadius: 4, padding: 'clamp(24px, 3vw, 34px)' }}>
              <p className="eyebrow" style={{ marginBottom: 10 }}>Request received</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 10 }}>Your review is on the way.</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.7, color: 'var(--muted)' }}>
                We will send the video to <span style={{ color: 'var(--ink)' }}>{form.email}</span> within two business days.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 4, padding: 'clamp(22px, 3vw, 32px)', display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>
              <div>
                <label htmlFor="sro-site" style={label}>Your website</label>
                <input id="sro-site" name="site" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" style={input}
                  value={form.site} onChange={(e) => setForm((f) => ({ ...f, site: e.target.value }))} />
              </div>
              <div className="sro-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label htmlFor="sro-name" style={label}>Name</label>
                  <input id="sro-name" name="name" autoComplete="name" placeholder="Jane Smith" style={input}
                    value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label htmlFor="sro-email" style={label}>Email</label>
                  <input id="sro-email" name="email" type="email" autoComplete="email" placeholder="jane@business.com" style={input}
                    value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                </div>
              </div>

              {/* Honeypot: off-screen and unnamed */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                <label htmlFor="sro-website">Website</label>
                <input id="sro-website" type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
              </div>

              {invalid && status !== 'sending' && (normalizeSite(form.site) === null || form.name.trim().length < 2 || !emailRegex.test(form.email.trim())) && (
                <p role="alert" style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-deep)' }}>
                  Please add your name, a valid email and your website address.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-deep)' }}>
                  Something went wrong. Please try again, or email contact@sunstatedevworks.com.
                </p>
              )}

              <button type="submit" disabled={status === 'sending'} className="btn btn-primary" style={{ border: 'none', justifyContent: 'center', cursor: status === 'sending' ? 'not-allowed' : 'pointer', opacity: status === 'sending' ? 0.7 : 1 }}>
                {status === 'sending' ? 'Sending…' : 'Send me my free review'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
      <style>{`
        #free-review input::placeholder { color: var(--faint); }
        #free-review input:focus { border-color: var(--accent) !important; }
        @media (max-width: 860px) { .sro-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { .sro-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

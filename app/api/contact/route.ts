import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { screenLead } from '@/lib/lead-screen'

// Everything a visitor types is escaped before it goes into an email, so nobody
// can slip their own links or markup into mail sent from the studio's domain.
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
const field = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const oneLine = (s: string) => s.replace(/\s+/g, ' ')
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// ── Basic in-memory rate limit (best-effort per warm instance) ──
const RATE_LIMIT = 5 // max submissions
const RATE_WINDOW_MS = 10 * 60 * 1000 // per 10 minutes per IP
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  // Opportunistic cleanup so the map doesn't grow unbounded
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every(t => now - t >= RATE_WINDOW_MS)) hits.delete(k)
  }
  return recent.length > RATE_LIMIT
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const name = oneLine(field(body.name, 120))
    const email = field(body.email, 254)
    const phone = oneLine(field(body.phone, 40))
    const company = oneLine(field(body.company, 160))
    const service = oneLine(field(body.service, 80))
    const budget = oneLine(field(body.budget, 80))
    const timeline = oneLine(field(body.timeline, 80))
    const message = field(body.message, 5000)
    // 'review' = the free video site review offer (components/SiteReviewOffer.tsx).
    // Its URL comes in as `site`: `website` is a honeypot name.
    const isReview = body.kind === 'review'
    const site = oneLine(field(body.site, 300))
    const honeypot = body._hp ?? body.website ?? ''

    // ── Honeypot: bots fill the hidden field. Pretend success, send nothing. ──
    if (typeof honeypot === 'string' && honeypot.trim() !== '') {
      return NextResponse.json({ success: true })
    }

    // ── Rate limit by client IP ──
    const ip = (req.headers.get('x-forwarded-for')?.split(',')[0].trim()) || 'unknown'
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }
    if (isReview && !site) {
      return NextResponse.json({ error: 'Missing website' }, { status: 400 })
    }

    // ── Screen for fake/scam inquiries: label them, never drop them ──
    // A review request's message is generated, so only its contact details are judged.
    const screen = screenLead({ name, email, phone, company, message }, { messageChecks: !isReview })
    const h = {
      name: esc(name), email: esc(email), phone: esc(phone), company: esc(company),
      service: esc(service), budget: esc(budget), timeline: esc(timeline), message: esc(message),
      first: esc(name.split(' ')[0]), site: esc(site),
    }
    const siteLink = /^https?:\/\//i.test(site) ? `<a href="${h.site}" style="color:#00D4C8;">${h.site}</a>` : h.site
    const screenBox = screen.reasons.length === 0 ? '' : `
  <div style="background:${screen.flagged ? 'rgba(244,98,42,0.10)' : 'rgba(255,255,255,0.03)'};border:1px solid ${screen.flagged ? 'rgba(244,98,42,0.5)' : 'rgba(255,255,255,0.07)'};border-radius:8px;padding:20px 24px;margin-bottom:20px;">
    <p style="margin:0 0 10px;font-size:10px;color:${screen.flagged ? '#F4622A' : '#7A8FA6'};letter-spacing:0.12em;text-transform:uppercase;">${screen.flagged ? 'Possible spam · verify before quoting' : 'Worth a glance'}</p>
    <ul style="margin:0;padding-left:18px;font-size:13px;color:#F0EDE6;line-height:1.7;">${screen.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
    ${screen.flagged ? `<p style="margin:12px 0 0;font-size:12px;color:#7A8FA6;line-height:1.6;">No auto-reply was sent. If you answer, ask for their business website and a quick phone call first. Never send any part of a client's payment on to a third party.</p>` : ''}
  </div>`

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set')
      return NextResponse.json({ error: 'Email service is not configured' }, { status: 500 })
    }
    const resend = new Resend(apiKey)

    // ── Notification email to Sunstate team ──
    // Resend reports failures in the result rather than throwing; without this
    // check a failed send told the visitor "message received" and the lead was lost.
    const notified = await resend.emails.send({
      from: 'Contact Form <contact@sunstatedevworks.com>',
      to: ['contact@sunstatedevworks.com'],
      replyTo: email,
      subject: `${screen.flagged ? 'Possible spam · ' : ''}${isReview ? 'Free site review request' : 'New inquiry'} from ${name}${company ? ` · ${company}` : ''}`,
      html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#0D1B2A;font-family:'Courier New',monospace;">
<div style="max-width:600px;margin:0 auto;padding:40px 24px;">

  <div style="border-bottom:1px solid rgba(0,212,200,0.2);padding-bottom:20px;margin-bottom:28px;">
    <p style="margin:0 0 4px;font-size:10px;color:#00D4C8;letter-spacing:0.12em;text-transform:uppercase;">Sunstate DevWorks · New Lead</p>
    <h1 style="margin:0;font-size:22px;color:#F0EDE6;font-weight:700;">${isReview ? 'Free Site Review Request' : 'Project Inquiry'}</h1>
  </div>
${screenBox}

  <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:8px;padding:24px;margin-bottom:20px;">
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;width:90px;">Name</td><td style="padding:7px 0;font-size:14px;color:#F0EDE6;font-weight:600;">${h.name}</td></tr>
      <tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Email</td><td style="padding:7px 0;font-size:14px;color:#00D4C8;">${h.email}</td></tr>
      ${phone ? `<tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Phone</td><td style="padding:7px 0;font-size:14px;color:#F0EDE6;">${h.phone}</td></tr>` : ''}
      ${company ? `<tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Company</td><td style="padding:7px 0;font-size:14px;color:#F0EDE6;">${h.company}</td></tr>` : ''}
      ${site ? `<tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Website</td><td style="padding:7px 0;font-size:14px;color:#F0EDE6;">${siteLink}</td></tr>` : ''}
      ${service ? `<tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Service</td><td style="padding:7px 0;font-size:14px;color:#F4622A;font-weight:600;">${h.service}</td></tr>` : ''}
      ${budget ? `<tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Budget</td><td style="padding:7px 0;font-size:14px;color:#F0EDE6;">${h.budget}</td></tr>` : ''}
      ${timeline ? `<tr><td style="padding:7px 0;font-size:10px;color:#7A8FA6;text-transform:uppercase;letter-spacing:0.08em;">Timeline</td><td style="padding:7px 0;font-size:14px;color:#F0EDE6;">${h.timeline}</td></tr>` : ''}
    </table>
  </div>

  <div style="background:rgba(0,212,200,0.04);border:1px solid rgba(0,212,200,0.12);border-radius:8px;padding:24px;margin-bottom:28px;">
    <p style="margin:0 0 10px;font-size:10px;color:#00D4C8;text-transform:uppercase;letter-spacing:0.1em;">Message</p>
    <p style="margin:0;font-size:14px;color:#F0EDE6;line-height:1.8;white-space:pre-wrap;">${h.message}</p>
  </div>

  <div style="text-align:center;padding-top:20px;border-top:1px solid rgba(255,255,255,0.06);">
    <p style="margin:0 0 6px;font-size:13px;color:#F0EDE6;font-weight:600;">Reply directly to: <span style="color:#00D4C8;">${h.email}</span></p>
    <p style="margin:0;font-size:11px;color:#7A8FA6;">Hit reply in your email client. It goes straight to them.</p>
  </div>

</div>
</body>
</html>`,
    })
    if (notified.error) throw new Error(notified.error.message)

    // ── Auto-reply to the person who submitted ──
    // Not for likely spam: it only confirms to a scammer that the inbox is live,
    // and mail to made-up addresses bounces and hurts the domain's sending reputation.
    if (!screen.flagged) await resend.emails.send({
      from: 'Nick @ Sunstate DevWorks <contact@sunstatedevworks.com>',
      to: [email],
      subject: isReview ? `Got it, ${name.split(' ')[0]}, your site review is on the way` : `Got it, ${name.split(' ')[0]}, we'll be in touch soon`,
      html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#0D1B2A;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<div style="max-width:560px;margin:0 auto;padding:48px 24px;">

  <div style="border-bottom:1px solid rgba(0,212,200,0.15);padding-bottom:24px;margin-bottom:32px;">
    <p style="margin:0 0 8px;font-size:11px;color:#00D4C8;letter-spacing:0.12em;text-transform:uppercase;font-family:'Courier New',monospace;">Sunstate DevWorks · Mesa, AZ</p>
    <h1 style="margin:0;font-size:28px;color:#F0EDE6;font-weight:800;letter-spacing:-0.02em;line-height:1.1;">${isReview ? 'We got your request,' : 'We got your message,'}<br /><span style="color:#00D4C8;">${h.first}.</span></h1>
  </div>

  ${isReview
    ? `<p style="margin:0 0 20px;font-size:16px;color:#7A8FA6;line-height:1.8;">Thanks for sending over ${siteLink}. Nick will record a short video walking through what is slowing it down, what may be costing you leads, and what he would fix first, and send it to this address within two business days. No call needed, and no obligation.</p>`
    : `<p style="margin:0 0 20px;font-size:16px;color:#7A8FA6;line-height:1.8;">Thanks for reaching out. We typically respond within a couple of hours during business hours, and someone from our team will be in touch shortly to set up a quick discovery call.</p>`}

  ${service && !isReview ? `<div style="background:rgba(244,98,42,0.06);border:1px solid rgba(244,98,42,0.15);border-radius:8px;padding:16px 20px;margin-bottom:24px;"><p style="margin:0;font-size:13px;color:#7A8FA6;font-family:'Courier New',monospace;text-transform:uppercase;letter-spacing:0.08em;">You selected: <span style="color:#F4622A;font-weight:700;">${h.service}</span></p></div>` : ''}

  <p style="margin:0 0 32px;font-size:16px;color:#7A8FA6;line-height:1.8;">In the meantime, feel free to browse our work at <a href="https://sunstatedevworks.com/works" style="color:#00D4C8;">sunstatedevworks.com/works</a>.</p>

  <div style="border-top:1px solid rgba(255,255,255,0.06);padding-top:24px;">
    <p style="margin:0;font-size:13px;color:#7A8FA6;line-height:1.7;">Nick &amp; the Sunstate DevWorks team<br /><span style="color:#00D4C8;">contact@sunstatedevworks.com</span><br /><span style="font-size:11px;font-family:'Courier New',monospace;letter-spacing:0.06em;text-transform:uppercase;">Mesa, Arizona · Available Now</span></p>
  </div>

</div>
</body>
</html>`,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Resend error:', err)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
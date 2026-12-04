// Scores a contact-form lead for the marks of fake and scam inquiries, so the
// notification email can say "possible spam" and why. It flags; it never blocks:
// a real client who trips a rule still lands in the inbox, just labeled.
//
// The pattern it is tuned for is the overpayment scam aimed at web designers: a
// free webmail address, a junk phone number, a placeholder company and a one-line
// "looking for a reliable web developer" message with nothing specific in it.

export type Lead = { name: string; email: string; phone: string; company: string; message: string }
export type Screening = { score: number; flagged: boolean; reasons: string[] }

// A lead at or above this score is labeled "possible spam".
export const FLAG_THRESHOLD = 3

const FREE_MAIL = new Set([
  'gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'live.com', 'msn.com',
  'yahoo.com', 'ymail.com', 'aol.com', 'icloud.com', 'me.com', 'mac.com', 'proton.me',
  'protonmail.com', 'gmx.com', 'gmx.us', 'mail.com', 'yandex.com', 'zoho.com',
])

const DISPOSABLE_MAIL = new Set([
  'mailinator.com', 'guerrillamail.com', 'sharklasers.com', '10minutemail.com', 'temp-mail.org',
  'yopmail.com', 'trashmail.com', 'maildrop.cc', 'getnada.com', 'dispostable.com', 'tempmail.com',
])

const GENERIC_COMPANY = /^(school|company|business|my business|my company|personal|self|none|no|n\/?a|null|test|home|private|individual|organi[sz]ation|llc|inc|church|startup|freelance|freelancer|me|website|[-.\s]+)$/i

// "I'm looking for a skilled and reliable website developer", "need a web designer"...
const WEB_DEV_OPENER = /\b(looking for|need|want|require|in need of|seeking)\b[^.?!]{0,50}\b(web ?site|web)\s*(developer|designer|builder|expert)s?\b/i

// Cold pitches that come in through the form rather than inquiries.
const SALES_PITCH = /\b(i (checked|reviewed|audited|noticed|came across|visited|looked at) your (web)?site|rank your (web)?site|first page of google|backlinks?|guest posts?|white[- ]label|outsourc\w*|we (can|will) (get|bring|increase|boost|grow|drive) (you|your)|our (agency|team|company) (offers|provides|specializes))\b/i

// The landing page folds phone and current site into the message; drop those
// lines so only what the person actually wrote is judged.
function ownWords(message: string): string {
  return message
    .split('\n')
    .filter((l) => !/^(Phone|Current website):/i.test(l.trim()))
    .join(' ')
    .replace('(No additional details provided)', '')
    .trim()
}

function phoneFrom(lead: Lead): string {
  if (lead.phone) return lead.phone
  return lead.message.match(/^Phone:\s*(.+)$/im)?.[1] ?? ''
}

// Returns why a US phone number looks invented, or null. Numbers that aren't
// 10-digit US numbers (international, extensions) are left alone.
function phoneProblem(raw: string): string | null {
  let d = raw.replace(/\D/g, '')
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1)
  if (d.length !== 10) return null
  const area = d.slice(0, 3)
  const exchange = d.slice(3, 6)
  if (/^[01]/.test(area) || /^[01]/.test(exchange)) return 'Phone number is not a valid US number'
  if (exchange === '555' && d.slice(6, 8) === '01') return 'Phone number is a fictional 555-01xx number'
  if (new Set(d).size <= 3) return 'Phone number looks made up (only a few repeating digits)'
  return null
}

// messageChecks: false skips the rules about what the message says, for forms
// whose message is generated rather than written (the free site review).
export function screenLead(lead: Lead, { messageChecks = true }: { messageChecks?: boolean } = {}): Screening {
  const reasons: string[] = []
  let score = 0
  const add = (points: number, reason: string) => { score += points; reasons.push(reason) }

  const domain = lead.email.split('@')[1]?.toLowerCase().trim() ?? ''
  if (DISPOSABLE_MAIL.has(domain)) add(3, `Throwaway email address (${domain})`)
  else if (FREE_MAIL.has(domain)) add(1, `Free email address (${domain}), not a business domain`)
  else if (domain) score -= 1 // a business domain is a good sign

  const phone = phoneProblem(phoneFrom(lead))
  if (phone) add(2, phone)

  const company = lead.company.trim()
  if (company && GENERIC_COMPANY.test(company)) add(1, `Company name is a placeholder ("${company}")`)

  if (/https?:\/\/|www\.|\d/.test(lead.name)) add(2, 'Name field contains numbers or a link')

  if (!messageChecks) return { score, flagged: score >= FLAG_THRESHOLD, reasons }

  const words = ownWords(lead.message)
  const wordCount = words.split(/\s+/).filter(Boolean).length
  if (wordCount < 12) add(1, `Very short message (${wordCount} words), no project details`)
  if (WEB_DEV_OPENER.test(words) && wordCount < 25)
    add(2, 'Generic "looking for a web developer" opener, the usual first line of the overpayment scam')
  if (SALES_PITCH.test(words)) add(3, 'Reads as a sales pitch, not a project inquiry')
  if ((words.match(/https?:\/\/|www\./g) ?? []).length >= 3) add(2, 'Message is full of links')

  return { score, flagged: score >= FLAG_THRESHOLD, reasons }
}

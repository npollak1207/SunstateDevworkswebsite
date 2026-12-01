import { ImageResponse } from 'next/og'
import { INLINE_GAP, INLINE_WORD_WIDTH, inlineLockupSvg } from '@/lib/brand'

// Default social share image for every page that doesn't define its own.
export const alt = 'Sunstate DevWorks: custom web, mobile apps, branding and AI from Mesa, Arizona'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The logo goes in as an SVG image so the badge's gradients render exactly as on the site.
const LOGO_H = 92
const LOGO_W = Math.round(LOGO_H * (1 + INLINE_GAP + INLINE_WORD_WIDTH))
const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(inlineLockupSvg()).toString('base64')}`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 80px 72px', background: '#F4F1EA', color: '#17140F' }}>
        <img src={LOGO_SRC} width={LOGO_W} height={LOGO_H} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.035em', maxWidth: 980 }}>
            Custom web, apps &amp; AI, hand-coded in Arizona.
          </div>
          <div style={{ marginTop: 32, fontSize: 30, color: '#3A352D' }}>
            Web design · Mobile apps · Branding · AI automation
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#726C5C' }}>
          <div>Mesa · Gilbert · Phoenix · Scottsdale · Chandler · Tempe</div>
          <div style={{ color: '#F04E23' }}>sunstatedevworks.com</div>
        </div>
      </div>
    ),
    size,
  )
}

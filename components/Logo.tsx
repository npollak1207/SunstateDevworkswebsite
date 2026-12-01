import { useId } from 'react'
import {
  BRAND_ACCENT, BRAND_CREAM, BRAND_INK, DEVWORKS_INLINE, DEVWORKS_PATH, INLINE_GAP, INLINE_WORD_HEIGHT,
  INLINE_WORD_VIEWBOX, INLINE_WORD_WIDTH, MARK_VIEWBOX, markSvg, STACKED_VIEWBOX, STACKED_WORDS, SUNSTATE_PATH,
} from '@/lib/brand'

// The logo appears several times per page (nav, mobile drawer, footer), and the
// badge's gradients and clip paths are looked up by id, so every copy gets its
// own. React's ids carry characters like « » or : that don't belong in url(#…).
function useSvgId() {
  return 'sd' + useId().replace(/[^\w-]/g, '')
}

type LogoProps = {
  /** inline: badge + "Sunstate DevWorks" on one line. stacked: the master two-line lockup. */
  variant?: 'inline' | 'stacked'
  /** Badge height in px. Leave unset to size the logo by the parent's font-size (1em = badge height). */
  height?: number
  /** dark for light backgrounds, light (cream "Sunstate") for dark ones. */
  tone?: 'dark' | 'light'
}

export default function Logo({ variant = 'inline', height, tone = 'dark' }: LogoProps) {
  const id = useSvgId()
  const top = tone === 'light' ? BRAND_CREAM : BRAND_INK

  if (variant === 'stacked') {
    return (
      <svg
        viewBox={STACKED_VIEWBOX}
        role="img"
        aria-label="Sunstate DevWorks"
        style={{ display: 'block', flexShrink: 0, fontSize: height, height: '1em', width: `${2402 / 956}em` }}
      >
        <svg width="956" height="956" viewBox={MARK_VIEWBOX} dangerouslySetInnerHTML={{ __html: markSvg(id) }} />
        <g transform={STACKED_WORDS}>
          <path d={SUNSTATE_PATH} fill={top} />
          <path d={DEVWORKS_PATH} fill={BRAND_ACCENT} />
        </g>
      </svg>
    )
  }

  return (
    <span
      role="img"
      aria-label="Sunstate DevWorks"
      style={{ display: 'inline-flex', alignItems: 'center', gap: `${INLINE_GAP}em`, fontSize: height, lineHeight: 0, flexShrink: 0 }}
    >
      <span className="wm-glyph" style={{ display: 'flex' }}>
        <svg
          viewBox={MARK_VIEWBOX}
          aria-hidden="true"
          focusable="false"
          style={{ display: 'block', width: '1em', height: '1em' }}
          dangerouslySetInnerHTML={{ __html: markSvg(id) }}
        />
      </span>
      <svg
        viewBox={INLINE_WORD_VIEWBOX}
        aria-hidden="true"
        focusable="false"
        style={{ display: 'block', height: `${INLINE_WORD_HEIGHT}em`, width: `${INLINE_WORD_WIDTH}em` }}
      >
        <path d={SUNSTATE_PATH} fill={top} />
        <path d={DEVWORKS_PATH} fill={BRAND_ACCENT} transform={DEVWORKS_INLINE} />
      </svg>
    </span>
  )
}

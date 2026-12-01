'use client'
import { useEffect, useRef } from 'react'
import {
  BADGE_BRACE_LEFT, BADGE_BRACE_RIGHT, BADGE_CACTUS, BADGE_CHEVRONS, BADGE_FACETS, BADGE_MOUNTAINS,
  BRAND_ACCENT, BRAND_INK,
} from '@/lib/brand'

/**
 * The home hero's scene: the logo badge opened out into a panorama. The same
 * sunburst sky, ground, ridge, saguaro, braces and chevrons as the badge
 * (drawn from the badge's own paths in lib/brand.ts), widened with mesas and a
 * Superstition-style range on either side, falling off into dusk at the edges.
 *
 * Every layer is an SVG on one 4000 x 1000 artboard with the sun at (2000, 600),
 * stretched to the scene's height and centred on --sun-x, so the layers stay in
 * register at any size while each one can move on its own: they rise into place
 * on load and drift apart on scroll (CSS only, .dh-* in globals.css), and on
 * desktop they shift with the pointer (the one bit of JS, below). No layer
 * needs JS to paint.
 *
 * Opening: once the ground has risen, the saguaro is "coded": its stripe fills
 * from the ground up, the braces draw, the chevrons type outward, then the
 * sun flares and the embers start.
 *
 * The sun rim-lights the foreground skyline, and the far saguaros appear only
 * where they fit whole on screen.
 *
 * Desktop (1024px and wider, landscape): the scene fills the hero and the copy
 * sits on its dark left side;
 * the saguaro is planted in the paper ridge along the hero's foot.
 * Narrower or portrait screens: the scene is a band across the top and the copy sits on
 * the ground under it; the saguaro is planted in a low mound.
 */

const VIEWBOX = '0 0 4000 1000'

// The badge is drawn in a 1000-unit square with its horizon at y=530. Placed
// here at 1.19x with that horizon on the hero's horizon (y=600).
const BADGE_AT = 'translate(2000 600) scale(1.19) translate(-500 -530)'
// The saguaro itself is drawn a size down from the badge's (0.87x, about the
// point where its trunk leaves the bottom of the scene), with a thinner, warmer
// outline: sunlit, and a step below the headline's white, so the scene carries
// the headline instead of outshining it. --sun-x in globals.css allows for its
// half-width (19cqh).
const CACTUS_AT = 'translate(500 866) scale(0.87) translate(-500 -866)'
const CACTUS_OUTLINE = '#F2E4CE'
// The chevrons ride 50 badge units higher than in the badge so they clear the
// bottom edge of the hero instead of being cut through.
const CHEVRONS_AT = 'translate(0 -50)'
// The badge's chevron path is two closed shapes, '<' then '>'.
const [CHEVRON_LEFT, CHEVRON_RIGHT] = BADGE_CHEVRONS.split(/ (?=M)/)
// The badge's facets: a small one on the left foothill, then the two peaks'.
// The small one is hidden where it would sit under the stats (globals.css).
const [FACET_SMALL, FACET_LEFT, FACET_RIGHT] = BADGE_FACETS.split(/ (?=M)/)

// Sunburst: the badge's seven wedges (15° wide, 12.5° apart), run out far
// enough to cover the widest screen.
const RAYS = [[0, 15], [27.5, 42.5], [55, 70], [82.5, 97.5], [110, 125], [137.5, 152.5], [165, 180]]
  .map(([a, b]) => {
    const p = (deg: number) => `${(2000 + 3000 * Math.cos((deg * Math.PI) / 180)).toFixed(1)},${(600 - 3000 * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`
    return `M2000,600 L${p(a)} L${p(b)} Z`
  })
  .join(' ')

const poly = (pts: string) => `M${pts.trim().split(/\s+/).join(' L')}`

// Far mesas: flat tops standing on the horizon, nothing near the sun.
const FAR = poly(`0,604 0,582 120,570 180,556 300,556 340,572 470,576 520,564 640,562 690,578 820,582 900,566
  980,558 1080,558 1120,574 1260,584 1360,578 1440,588 1560,594 1620,604
  2380,604 2420,592 2520,586 2600,572 2680,560 2800,560 2850,574 2960,580 3040,566 3160,564 3220,552 3340,552
  3380,570 3500,578 3600,566 3700,560 3800,572 3900,566 4000,574 4000,604`) + ' Z'

// The ranges below are drawn in the badge's own manner: a few big peaks on
// long straight slopes, with the odd flat notch on a shoulder, rather than
// many small teeth.

// Mid range: a crown of peaks on the left, a lower shoulder on the right, and a
// dip behind the saguaro so the lit ground shows around its base. The far
// saguaros stand on its skyline (2384 and 2700 on the right).
const MID = poly(`0,1000 0,548 120,520 210,546 236,542 380,456 470,520 500,514 600,562 700,520 820,470 880,500
  904,496 1000,546 1060,528 1180,450 1270,520 1300,516 1400,566 1500,592 1580,640 1660,700 1760,760
  2240,760 2330,700 2400,640 2450,590 2510,560 2560,572 2640,548 2720,564 2760,556 2860,486 2920,520 2946,516
  3070,580 3190,548 3320,476 3390,516 3416,512 3540,570 3680,540 3800,496 3880,528 4000,520 4000,1000`) + ' Z'

// Front ridge, continued out from both edges of the badge's own ridge (which
// spans x 1405-2595 at this scale), meeting it on its own skyline.
const FRONT_LEFT = poly(`1420,1000 1420,812.2 1405,816.6 1330,846 1190,748 1160,770 1136,768 1040,850 980,834
  950,842 820,738 740,808 700,794 660,812 520,760 480,786 456,784 360,856 220,790 120,846 60,834 0,852 0,1000`) + ' Z'
const FRONT_RIGHT = poly(`2580,1000 2580,709.3 2595,701.2 2668,756 2700,742 2722,744 2830,640 2930,734 2962,722
  2990,728 3080,790 3200,700 3290,770 3320,762 3350,766 3480,690 3570,760 3700,800 3820,736 3900,780 4000,770
  4000,1000`) + ' Z'
// One lightning facet on the right ridge's tallest peak: the badge's own right
// facet, drawn a size down.
const FRONT_RIGHT_FACET = poly('2827,677 2853,781 2813,767 2882,892 2737,789') + ' Z'

// Narrow screens: a low mound of ground the saguaro's trunk is planted in, so
// it ends on a rounded crest instead of being cut flat by the scene's bottom
// edge right above the copy. Just wider than the trunk, clear of the chevrons;
// it runs past the bottom edge so no sliver of trunk shows under it. Its crest
// catches the light like the ridges' rims.
const MOUND_CREST = 'M1870,1010 C1890,985 1930,957 2000,953 C2070,957 2110,985 2130,1010'
const MOUND = MOUND_CREST + ' Z'

// The page's own paper, rising into the bottom of the hero as the nearest
// ridge: peaks to either side and a low saddle under the saguaro, so the
// chevrons by its trunk stay whole.
const RIDGE = poly(`0,1000 0,962 64,950 150,886 196,916 224,912 292,958 368,946 456,884 494,906 520,902 606,966
  690,952 792,892 866,948 936,936 1044,896 1080,914 1106,910 1204,964 1302,950 1384,916 1446,956 1560,984
  1680,997 2320,997 2430,984 2528,944 2566,956 2664,892 2706,914 2732,910 2830,962 2910,948 3016,890 3064,914
  3166,958 3290,920 3404,962 3528,928 3650,966 3786,924 3904,958 4000,944 4000,1000`) + ' Z'

// A distant saguaro silhouette, base at (x, y), h units tall.
function farSaguaro(x: number, y: number, h: number) {
  const s = h / 100
  const P = (dx: number, dy: number) => `${(x + dx * s).toFixed(1)},${(y + dy * s).toFixed(1)}`
  return `M${P(0, 0)} L${P(0, -100)} M${P(0, -38)} L${P(-20, -38)} Q${P(-28, -38)} ${P(-28, -46)} L${P(-28, -70)} M${P(0, -50)} L${P(18, -50)} Q${P(26, -50)} ${P(26, -58)} L${P(26, -82)}`
}
// Each is shown only where it fits whole on screen (the .dh-sag-* rules in
// globals.css), so none is ever cut through by the edge.
const SAGUAROS: { d: string; w: number; cls: string }[] = [
  { d: farSaguaro(1640, 682, 74), w: 12, cls: 'dh-sag dh-sag-a' },
  { d: farSaguaro(2384, 664, 84), w: 13, cls: 'dh-sag dh-sag-b' },
  { d: farSaguaro(2700, 562, 46), w: 8, cls: 'dh-sag dh-sag-c' },
]

// Embers lifting off the ground around the saguaro: offset from the sun (in
// hundredths of the scene height), size (px), duration and delay (s), drift.
// They start once the opening has played (EMBERS_AFTER).
const EMBERS_AFTER = 1.9
const EMBERS: [number, number, number, number, number, number][] = [
  [-26, 6, 4, 11, 0, 3], [-17, 4, 3, 14, 3.2, -2], [-9, 8, 5, 12, 1.4, 4], [-3, 3, 3, 16, 5.6, -3],
  [6, 5, 4, 13, 2.3, 2], [13, 7, 3, 15, 7.1, -4], [21, 4, 5, 11.5, 0.8, 3], [29, 6, 3, 17, 4.4, -2],
  [-36, 9, 3, 18, 6.3, 2], [37, 9, 4, 14.5, 9.0, -3], [-21, 12, 3, 19, 10.4, 4], [17, 11, 3, 16.5, 12.2, -3],
]

/**
 * Desktop pointer parallax: each [data-depth] wrapper slides up to `depth` px
 * against the pointer (nearest layers most), eased toward the target on
 * animation frames, written straight to style.transform so React never
 * re-renders. Off for touch, narrow screens, reduced motion, or when the hero
 * is out of view.
 */
function usePointerParallax(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scene = ref.current
    if (!scene) return
    const enabled = window.matchMedia('(pointer: fine) and (min-width: 1024px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)')
    const layers = Array.from(scene.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({ el, depth: Number(el.dataset.depth) }))
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, inView = true

    const tick = () => {
      x += (tx - x) * 0.07
      y += (ty - y) * 0.07
      for (const { el, depth } of layers) el.style.transform = `translate3d(${(-x * depth).toFixed(2)}px, ${(-y * depth * 0.35).toFixed(2)}px, 0)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(tick) : 0
    }
    const ease = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const onMove = (e: PointerEvent) => {
      if (!inView || !enabled.matches || e.pointerType !== 'mouse') return
      tx = (e.clientX / window.innerWidth) * 2 - 1
      ty = (e.clientY / window.innerHeight) * 2 - 1
      ease()
    }
    const recentre = () => { tx = 0; ty = 0; ease() }
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (!inView) recentre() })
    io.observe(scene)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', recentre)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', recentre)
    }
  }, [ref])
}

export default function DesertHero() {
  const ref = useRef<HTMLDivElement>(null)
  usePointerParallax(ref)

  return (
    <>
    <div ref={ref} className="dh-scene" aria-hidden="true">
      {/* Sky and ground: the badge's light and red ray gradients, run out to dusk. */}
      <div className="dh-plane dh-p-sky"><div className="dh-tilt" data-depth="6">
        <svg className="dh-layer dh-in-sky" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <defs>
            <radialGradient id="dh-sky" gradientUnits="userSpaceOnUse" cx="2000" cy="600" r="1680">
              <stop offset="0" stopColor="#FFE7BC" />
              <stop offset="0.127" stopColor="#FFC578" />
              <stop offset="0.233" stopColor="#FF974E" />
              <stop offset="0.333" stopColor="#F5602B" />
              <stop offset="0.53" stopColor="#9E2C15" />
              <stop offset="0.77" stopColor="#3A160C" />
              <stop offset="1" stopColor={BRAND_INK} />
            </radialGradient>
            <radialGradient id="dh-ray" gradientUnits="userSpaceOnUse" cx="2000" cy="600" r="1680">
              <stop offset="0" stopColor="#FF7A3D" />
              <stop offset="0.133" stopColor="#F04B1F" />
              <stop offset="0.267" stopColor="#B8341A" />
              <stop offset="0.333" stopColor="#9E2C15" />
              <stop offset="0.53" stopColor="#5E1D0E" />
              <stop offset="0.77" stopColor="#241410" />
              <stop offset="1" stopColor={BRAND_INK} />
            </radialGradient>
            <radialGradient id="dh-land" gradientUnits="userSpaceOnUse" cx="2000" cy="600" r="1700">
              <stop offset="0" stopColor="#FF974E" />
              <stop offset="0.177" stopColor="#F04B1F" />
              <stop offset="0.32" stopColor="#B8341A" />
              <stop offset="0.55" stopColor="#5E1D0E" />
              <stop offset="0.8" stopColor="#241410" />
              <stop offset="1" stopColor={BRAND_INK} />
            </radialGradient>
          </defs>
          <rect width="4000" height="600" fill="url(#dh-sky)" />
          <path d={RAYS} fill="url(#dh-ray)" />
          <rect y="600" width="4000" height="400" fill="url(#dh-land)" />
        </svg>
        <div className="dh-stars" />
        <div className="dh-stars dh-stars-2" />
      </div></div>

      {/* The sun itself: a bloom on the horizon behind the saguaro, and the
          one-off flare when the opening finishes. */}
      <div className="dh-plane dh-p-glow"><div className="dh-tilt" data-depth="6">
        <div className="dh-glow" />
        <div className="dh-flare" />
      </div></div>

      <div className="dh-plane dh-p-far"><div className="dh-tilt" data-depth="12">
        <svg className="dh-layer dh-in-far" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <defs>
            <radialGradient id="dh-far" gradientUnits="userSpaceOnUse" cx="2000" cy="600" r="1500">
              <stop offset="0" stopColor="#EE6A34" />
              <stop offset="0.3" stopColor="#C9441D" />
              <stop offset="0.6" stopColor="#5E1D0E" />
              <stop offset="1" stopColor="#1E130D" />
            </radialGradient>
          </defs>
          <path d={FAR} fill="url(#dh-far)" />
        </svg>
      </div></div>

      <div className="dh-plane dh-p-mid"><div className="dh-tilt" data-depth="20">
        <svg className="dh-layer dh-in-mid" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <defs>
            <radialGradient id="dh-mid" gradientUnits="userSpaceOnUse" cx="2000" cy="600" r="1400">
              <stop offset="0" stopColor="#A8361A" />
              <stop offset="0.35" stopColor="#7A2613" />
              <stop offset="0.7" stopColor="#331810" />
              <stop offset="1" stopColor={BRAND_INK} />
            </radialGradient>
          </defs>
          <path d={MID} fill="url(#dh-mid)" />
          <g fill="none" stroke={BRAND_INK} strokeLinecap="round" strokeLinejoin="round" opacity="0.92">
            {SAGUAROS.map((s, i) => <path key={i} d={s.d} strokeWidth={s.w} className={s.cls} />)}
          </g>
        </svg>
      </div></div>

      {/* Scrims darken the sky behind the nav and the copy; they sit under the
          foreground so the saguaro itself is never dimmed. */}
      <div className="dh-scrim-top" />
      <div className="dh-scrim-side" />

      {/* Rim light: the sun catching the foreground skyline, brightest nearest
          it. A stroke along the front ridges' own outlines, one plane under
          them (same depth, so it moves with them), so only its outer half
          shows, as a lit edge. It lets the ridges read where they are ink on
          dusk; on desktop it is kept out from behind the copy (globals.css). */}
      <div className="dh-plane dh-p-rim"><div className="dh-tilt" data-depth="34">
        <svg className="dh-layer dh-in-front" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <defs>
            <radialGradient id="dh-rim" gradientUnits="userSpaceOnUse" cx="2000" cy="600" r="1500">
              <stop offset="0" stopColor="#FFE7BC" />
              <stop offset="0.18" stopColor="#FFB36B" />
              <stop offset="0.32" stopColor="#F2652C" />
              <stop offset="0.5" stopColor="#A8361A" />
              <stop offset="0.72" stopColor="#6A2211" />
              <stop offset="1" stopColor="#3A160C" />
            </radialGradient>
          </defs>
          <g fill="none" stroke="url(#dh-rim)" strokeWidth="6" strokeLinejoin="miter" strokeMiterlimit="4">
            <path d={FRONT_LEFT} />
            <path d={FRONT_RIGHT} />
            <path d={BADGE_MOUNTAINS} transform={BADGE_AT} strokeWidth={6 / 1.19} />
          </g>
        </svg>
      </div></div>

      {/* Dusk falls over the sky and ranges as the page scrolls; the saguaro in
          front stays crisp, so it reads as a stronger silhouette. */}
      <div className="dh-dusk" />

      {/* Sets the far planes down into the ground below them. Under the
          foreground, so the saguaro and chevrons stay crisp to the edge. */}
      <div className="dh-fade" />

      {/* Foreground: the badge's own ridge, chevrons and saguaro, at hero scale,
          with embers lifting off the ground behind the ridge. */}
      <div className="dh-plane dh-p-front"><div className="dh-tilt" data-depth="34">
        <div className="dh-embers">
          {EMBERS.map(([x, y, size, d, delay, dx], i) => (
            <span key={i} className="dh-ember" style={{ left: `${x}cqh`, top: `${y}cqh`, '--s': `${size}px`, '--d': `${d}s`, '--dl': `${delay + EMBERS_AFTER}s`, '--dx': `${dx}cqh` } as React.CSSProperties} />
          ))}
        </div>
        <svg className="dh-layer dh-in-front" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <defs>
            {/* Soft backlight hugging the saguaro. Static, so it is blurred once
                when the layer is drawn, never per frame. */}
            <filter id="dh-halo" x="-45%" y="-20%" width="190%" height="140%">
              <feGaussianBlur stdDeviation="26" />
            </filter>
          </defs>
          <path d={FRONT_LEFT} fill={BRAND_INK} />
          <path d={FRONT_RIGHT} fill={BRAND_INK} />
          <path d={FRONT_RIGHT_FACET} fill={BRAND_ACCENT} />
          <g transform={BADGE_AT}>
            {/* Under the ridge, so the light shows against the sky, not the rock. */}
            <path d={BADGE_CACTUS} transform={CACTUS_AT} fill="none" stroke="#FFD9A6" strokeWidth="120" strokeLinejoin="round" opacity="0.6" filter="url(#dh-halo)" />
            <path d={BADGE_MOUNTAINS} fill={BRAND_INK} />
            <path className="dh-facet-small" d={FACET_SMALL} fill={BRAND_ACCENT} />
            <path d={`${FACET_LEFT} ${FACET_RIGHT}`} fill={BRAND_ACCENT} />
            <g transform={CHEVRONS_AT}>
              <path className="dh-code-chev dh-code-chev-l" d={CHEVRON_LEFT} fill={BRAND_ACCENT} />
              <path className="dh-code-chev dh-code-chev-r" d={CHEVRON_RIGHT} fill={BRAND_ACCENT} />
            </g>
            <g transform={CACTUS_AT}>
              <path d={BADGE_CACTUS} fill="none" stroke={CACTUS_OUTLINE} strokeWidth="32" strokeLinejoin="round" />
              <path d={BADGE_CACTUS} fill={BRAND_INK} />
              {/* Drawn from the ground up (starts below the hero's bottom edge). */}
              <path className="dh-code dh-code-stripe" d="M500,900 V243" pathLength={1} stroke="#FF7A3D" strokeWidth="22" strokeLinecap="round" fill="none" />
              <path className="dh-code dh-code-brace-l" d={BADGE_BRACE_LEFT} pathLength={1} fill="none" stroke="#FF7A3D" strokeWidth="20" strokeMiterlimit="6" />
              <path className="dh-code dh-code-brace-r" d={BADGE_BRACE_RIGHT} pathLength={1} fill="none" stroke="#FF7A3D" strokeWidth="20" strokeMiterlimit="6" />
            </g>
          </g>
          <g className="dh-mound">
            <path d={MOUND} fill={BRAND_INK} />
            <path d={MOUND_CREST} fill="none" stroke="url(#dh-rim)" strokeWidth="5" opacity="0.8" />
          </g>
        </svg>
      </div></div>
    </div>

    {/* The next section's paper, cut as a foreground ridge. Outside the scene so
        it sits above the hero's grain and matches the paper below exactly. On
        desktop it shares the scene's artboard (so its saddle sits under the
        saguaro); narrower, it is a strip of the same ridge along the bottom. */}
    <div className="hero-ridge" aria-hidden="true">
      <svg className="dh-layer hero-ridge-wide" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false"><path d={RIDGE} /></svg>
      <svg className="hero-ridge-narrow" viewBox="0 860 2800 140" preserveAspectRatio="xMinYMax slice" focusable="false"><path d={RIDGE} /></svg>
    </div>
    </>
  )
}

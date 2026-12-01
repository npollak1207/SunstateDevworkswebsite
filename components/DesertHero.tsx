import {
  BADGE_BRACE_LEFT, BADGE_BRACE_RIGHT, BADGE_CACTUS, BADGE_CHEVRONS, BADGE_FACETS, BADGE_MOUNTAINS,
  BRAND_ACCENT, BRAND_CREAM, BRAND_INK,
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
 * on load and drift apart on scroll (CSS only, .dh-* in globals.css). Nothing
 * here is ever transparent on the first frame, and no layer needs JS to paint.
 *
 * Desktop: the scene fills the hero and the copy sits on its dark left side.
 * Narrower screens: the scene is a band across the top and the copy sits on
 * the ground under it.
 */

const VIEWBOX = '0 0 4000 1000'

// The badge is drawn in a 1000-unit square with its horizon at y=530. Placed
// here at 1.19x with that horizon on the hero's horizon (y=600).
const BADGE_AT = 'translate(2000 600) scale(1.19) translate(-500 -530)'
// The chevrons ride 50 badge units higher than in the badge so they clear the
// bottom edge of the hero instead of being cut through.
const CHEVRONS_AT = 'translate(0 -50)'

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

// Mid range: a jagged crown on the left, a lower shoulder on the right, and a
// dip behind the saguaro so the lit ground shows around its base.
const MID = poly(`0,1000 0,540 200,520 380,550 520,526 640,560 760,532 840,508 900,522 960,490 1010,506 1060,480
  1120,500 1170,488 1230,522 1290,516 1350,550 1420,560 1500,592 1580,640 1660,700 1760,760
  2240,760 2330,700 2400,640 2450,590 2510,560 2560,572 2640,548 2720,564 2800,540 2900,558 3000,534
  3150,564 3300,544 3500,570 3700,550 3850,572 4000,558 4000,1000`) + ' Z'

// Front ridge, continued out from both edges of the badge's own ridge (which
// spans x 1405-2595 at this scale) in the same sharp, broken style.
const FRONT_LEFT = poly(`1420,1000 1420,816.6 1405,816.6 1340,792 1290,804 1236,758 1188,782 1150,770 1090,812
  1030,790 968,826 900,776 846,800 790,762 730,804 660,786 600,822 520,798 450,830 380,806 300,840 220,812
  140,846 60,826 0,840 0,1000`) + ' Z'
const FRONT_RIGHT = poly(`2580,1000 2580,701.2 2595,701.2 2640,730 2700,700 2752,662 2800,690 2846,676 2900,722
  2960,706 3030,748 3100,726 3180,764 3260,740 3340,778 3420,752 3520,790 3620,766 3720,800 3840,778 4000,804
  4000,1000`) + ' Z'
// One lightning facet, in the badge's manner, on the right ridge's tallest peak.
const FRONT_RIGHT_FACET = poly('2749.5,692.8 2771.2,779.5 2737.8,767.8 2795.3,872 2674.5,786.1') + ' Z'

// A distant saguaro silhouette, base at (x, y), h units tall.
function farSaguaro(x: number, y: number, h: number) {
  const s = h / 100
  const P = (dx: number, dy: number) => `${(x + dx * s).toFixed(1)},${(y + dy * s).toFixed(1)}`
  return `M${P(0, 0)} L${P(0, -100)} M${P(0, -38)} L${P(-20, -38)} Q${P(-28, -38)} ${P(-28, -46)} L${P(-28, -70)} M${P(0, -50)} L${P(18, -50)} Q${P(26, -50)} ${P(26, -58)} L${P(26, -82)}`
}
const SAGUAROS: { d: string; w: number; cls?: string }[] = [
  { d: farSaguaro(1640, 682, 74), w: 12, cls: 'dh-sag-left' },
  { d: farSaguaro(2384, 664, 84), w: 13 },
  { d: farSaguaro(2700, 562, 46), w: 8 },
]

// Embers lifting off the ground around the saguaro: offset from the sun (in
// hundredths of the scene height), size (px), duration and delay (s), drift.
const EMBERS: [number, number, number, number, number, number][] = [
  [-26, 6, 4, 11, 0, 3], [-17, 4, 3, 14, 3.2, -2], [-9, 8, 5, 12, 1.4, 4], [-3, 3, 3, 16, 5.6, -3],
  [6, 5, 4, 13, 2.3, 2], [13, 7, 3, 15, 7.1, -4], [21, 4, 5, 11.5, 0.8, 3], [29, 6, 3, 17, 4.4, -2],
  [-36, 9, 3, 18, 6.3, 2], [37, 9, 4, 14.5, 9.0, -3], [-21, 12, 3, 19, 10.4, 4], [17, 11, 3, 16.5, 12.2, -3],
]

export default function DesertHero() {
  return (
    <div className="dh-scene" aria-hidden="true">
      {/* Sky and ground: the badge's light and red ray gradients, run out to dusk. */}
      <div className="dh-plane dh-p-sky">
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
      </div>

      {/* The sun itself: a bloom on the horizon behind the saguaro. */}
      <div className="dh-plane dh-p-glow"><div className="dh-glow" /></div>

      <div className="dh-plane dh-p-far">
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
      </div>

      <div className="dh-plane dh-p-mid">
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
      </div>

      {/* Scrims darken the sky behind the nav and the copy; they sit under the
          foreground so the saguaro itself is never dimmed. */}
      <div className="dh-scrim-top" />
      <div className="dh-scrim-side" />

      {/* Dusk falls over the sky and ranges as the page scrolls; the saguaro in
          front stays crisp, so it reads as a stronger silhouette. */}
      <div className="dh-dusk" />

      {/* Foreground: the badge's own ridge, chevrons and saguaro, at hero scale,
          with embers lifting off the ground behind the ridge. */}
      <div className="dh-plane dh-p-front">
        <div className="dh-embers">
          {EMBERS.map(([x, y, size, d, delay, dx], i) => (
            <span key={i} className="dh-ember" style={{ left: `${x}cqh`, top: `${y}cqh`, '--s': `${size}px`, '--d': `${d}s`, '--dl': `${delay}s`, '--dx': `${dx}cqh` } as React.CSSProperties} />
          ))}
        </div>
        <svg className="dh-layer dh-in-front" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <path d={FRONT_LEFT} fill={BRAND_INK} />
          <path d={FRONT_RIGHT} fill={BRAND_INK} />
          <path d={FRONT_RIGHT_FACET} fill={BRAND_ACCENT} />
          <g transform={BADGE_AT}>
            <path d={BADGE_MOUNTAINS} fill={BRAND_INK} />
            <path d={BADGE_FACETS} fill={BRAND_ACCENT} />
            <path d={BADGE_CHEVRONS} fill={BRAND_ACCENT} transform={CHEVRONS_AT} />
            <g className="dh-cactus">
              <path d={BADGE_CACTUS} fill="none" stroke={BRAND_CREAM} strokeWidth="40" strokeLinejoin="round" />
              <path d={BADGE_CACTUS} fill={BRAND_INK} />
              <line x1="500" y1="243" x2="500" y2="1000" stroke="#FF7A3D" strokeWidth="22" strokeLinecap="round" />
              <path d={BADGE_BRACE_LEFT} fill="none" stroke="#FF7A3D" strokeWidth="20" strokeMiterlimit="6" />
              <path d={BADGE_BRACE_RIGHT} fill="none" stroke="#FF7A3D" strokeWidth="20" strokeMiterlimit="6" />
            </g>
          </g>
        </svg>
      </div>

      {/* Sets the scene down into the ground below it. */}
      <div className="dh-fade" />
    </div>
  )
}

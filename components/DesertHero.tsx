'use client'
import { useEffect, useRef, useSyncExternalStore } from 'react'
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
 * desktop they shift with the pointer. No layer needs JS to paint.
 *
 * Opening (CSS only, once per session): the scene starts at night, the sun
 * comes up behind the horizon, the sunburst's beams fan open, the light runs
 * along the ridge tops, then the saguaro is "coded" (its stripe fills from the
 * ground up, the braces draw, the chevrons type outward) and the sun flares.
 * Repeat views in the session skip it (html[data-dh-seen], set in layout.tsx).
 *
 * View source: a lens follows the pointer over the art (touch and drag on
 * phones) and shows the scene as its own drawing: outlines, anchor points,
 * bezier handles, the gradients' stops and snippets of the paths' code. After
 * the opening it sweeps the saguaro once by itself, so people find it.
 *
 * Desktop (1024px and wider, landscape): the scene fills the hero and the copy
 * sits on its dark left side; the saguaro is planted in the paper ridge along
 * the hero's foot. Narrower or portrait screens: the scene is a band across the
 * top and the copy sits on the ground under it; the saguaro is planted in a low
 * mound.
 */

type Pt = [number, number]

const VIEWBOX = '0 0 4000 1000'

// The badge is drawn in a 1000-unit square with its horizon at y=530. Placed
// here at 1.19x with that horizon on the hero's horizon (y=600).
const BADGE_AT = 'translate(2000 600) scale(1.19) translate(-500 -530)'
const badgeToArt = ([x, y]: Pt): Pt => [2000 + 1.19 * (x - 500), 600 + 1.19 * (y - 530)]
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
// The saguaro's stripe, drawn from the ground up (starts below the hero's bottom edge).
const STRIPE = 'M500,900 V243'

const f1 = (n: number) => +n.toFixed(1)
const at = (deg: number, r: number): Pt => [2000 + r * Math.cos((deg * Math.PI) / 180), 600 - r * Math.sin((deg * Math.PI) / 180)]
const poly = (pts: string) => `M${pts.trim().split(/\s+/).join(' L')}`
const line = (pts: Pt[]) => 'M' + pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' L')

/** A path's anchor points and bezier handles (absolute M L H V C Q A Z only, which is all these use). */
function nodes(d: string) {
  const t = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? []
  const anchors: Pt[] = []
  const handles: [Pt, Pt][] = []
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0
  const n = () => parseFloat(t[i++])
  while (i < t.length) {
    if (/[A-Za-z]/.test(t[i])) cmd = t[i++]
    const p0: Pt = [x, y]
    switch (cmd) {
      case 'M': x = n(); y = n(); sx = x; sy = y; anchors.push([x, y]); cmd = 'L'; break
      case 'L': x = n(); y = n(); anchors.push([x, y]); break
      case 'H': x = n(); anchors.push([x, y]); break
      case 'V': y = n(); anchors.push([x, y]); break
      case 'C': { const c1: Pt = [n(), n()], c2: Pt = [n(), n()]; x = n(); y = n(); handles.push([p0, c1], [[x, y], c2]); anchors.push([x, y]); break }
      case 'Q': { const c: Pt = [n(), n()]; x = n(); y = n(); handles.push([p0, c], [[x, y], c]); anchors.push([x, y]); break }
      case 'A': n(); n(); n(); n(); n(); x = n(); y = n(); anchors.push([x, y]); break
      case 'Z': case 'z': x = sx; y = sy; break
      default: i++
    }
    if ((cmd === 'Z' || cmd === 'z') && i < t.length && !/[A-Za-z]/.test(t[i])) i++
  }
  return { anchors, handles }
}
// Anchor marks: a zero-length stroke per point, drawn with a square cap at a
// fixed pixel size (non-scaling stroke), so they read as a vector editor's nodes.
const marks = (pts: Pt[]) => pts.map(([x, y]) => `M${f1(x)},${f1(y)}h0.01`).join('')
const onScene = (pts: Pt[]) => pts.filter(([x, y]) => y < 999 && x > 0 && x < 4000)

// Sunburst: the badge's seven red wedges (15° wide, 12.5° apart), and the six
// light beams between them, run out far enough to cover the widest screen. The
// sky is the wedges' red underneath and the beams are laid over it, so the
// opening can fan the beams open from the top.
const WEDGES: Pt[] = [[0, 15], [27.5, 42.5], [55, 70], [82.5, 97.5], [110, 125], [137.5, 152.5], [165, 180]]
const wedge = ([a, b]: Pt) => `M2000,600 L${at(a, 3000).map(f1).join(',')} L${at(b, 3000).map(f1).join(',')} Z`
// Each beam starts folded up to the vertical and swings out to its place (--a),
// the inner pair first (--bd).
const BEAMS = WEDGES.slice(0, -1).map(([, a], i) => {
  const b = WEDGES[i + 1][0]
  return { d: wedge([a, b]), from: `${f1((a + b) / 2 - 90)}deg`, delay: `${0.35 + 0.1 * Math.abs(i - 2.5) - 0.05}s` }
})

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

// Rim light: the foreground skyline from the saguaro's foot out to each edge
// (the badge's ridge, then the front ridge beyond it), so the opening can run
// the light along it outward from the sun.
const RIDGE_LINE = nodes(BADGE_MOUNTAINS).anchors.slice(1, -1).map(badgeToArt) // its skyline, left to right
const RIDGE_MID = RIDGE_LINE.findIndex(([x]) => Math.abs(x - 2000) < 1)
const RIM_LEFT = line([...RIDGE_LINE.slice(0, RIDGE_MID + 1).reverse(), ...nodes(FRONT_LEFT).anchors.slice(3, -1)])
const RIM_RIGHT = line([...RIDGE_LINE.slice(RIDGE_MID), ...nodes(FRONT_RIGHT).anchors.slice(3, -1)])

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
// They start once the opening has played (--ea in globals.css).
const EMBERS: [number, number, number, number, number, number][] = [
  [-26, 6, 4, 11, 0, 3], [-17, 4, 3, 14, 3.2, -2], [-9, 8, 5, 12, 1.4, 4], [-3, 3, 3, 16, 5.6, -3],
  [6, 5, 4, 13, 2.3, 2], [13, 7, 3, 15, 7.1, -4], [21, 4, 5, 11.5, 0.8, 3], [29, 6, 3, 17, 4.4, -2],
  [-36, 9, 3, 18, 6.3, 2], [37, 9, 4, 14.5, 9.0, -3], [-21, 12, 3, 19, 10.4, 4], [17, 11, 3, 16.5, 12.2, -3],
]

/* ─────────────────────────── the blueprint (view source) ─────────────────────────── */

// The sky gradient's stops, as rings around the sun (r = stop × 1680).
const SKY_STOPS: [number, string][] = [[0.127, '#FFC578'], [0.233, '#FF974E'], [0.333, '#F5602B'], [0.53, '#9E2C15'], [0.77, '#3A160C']]
const range = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)
const GRID = (step: number) =>
  range(0, 4000, step).map((x) => `M${x},0 V1000`).join('') + range(0, 1000, step).map((y) => `M0,${y} H4000`).join('')
const RAY_EDGES = WEDGES.flat().map((a) => `M2000,600 L${at(a, 3000).map(f1).join(',')}`).join('')

const CACTUS_NODES = nodes(BADGE_CACTUS)
const BRACE_NODES = [nodes(BADGE_BRACE_LEFT), nodes(BADGE_BRACE_RIGHT)]
const CACTUS_MARKS = marks([...CACTUS_NODES.anchors, ...BRACE_NODES.flatMap((b) => b.anchors), [500, 243]])
const BRACE_HANDLES = BRACE_NODES.flatMap((b) => b.handles)
const BADGE_MARKS = marks([...nodes(BADGE_MOUNTAINS).anchors.slice(1, -1), ...nodes(FACET_LEFT).anchors, ...nodes(FACET_RIGHT).anchors])
const FRONT_MARKS = marks(onScene([...nodes(FRONT_LEFT).anchors, ...nodes(FRONT_RIGHT).anchors, ...nodes(FRONT_RIGHT_FACET).anchors]))

// The saguaro's selection box, in artboard units: its outline's extent (the
// outline stroke reaches 16.6 units outside the path) down to the hero's foot.
const SEL = { l: 1812, r: 2188, t: 287, b: 1000 }
const SEL_HANDLES = marks([[SEL.l, SEL.t], [2000, SEL.t], [SEL.r, SEL.t], [SEL.l, 652], [SEL.r, 652]])

const FAR_MARKS = marks(onScene(nodes(FAR).anchors))
const MID_MARKS = marks(onScene(nodes(MID).anchors))

// Where a label sits on the artboard, and which of its edges is pinned there.
// Labels are laid out in a box the artboard's size and place (.bp-tags is also
// a .dh-layer), so they rise, settle and drift exactly as the drawing does.
function tag(x: number, y: number, ax: 'l' | 'c' | 'r', ay: 'm' | 'b'): React.CSSProperties {
  return {
    left: `${f1(x / 40)}%`, top: `${f1(y / 10)}%`,
    translate: `${ax === 'l' ? '0' : ax === 'c' ? '-50%' : '-100%'} ${ay === 'm' ? '-50%' : '-100%'}`,
  }
}

/* ─────────────────────────── behaviour ─────────────────────────── */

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

// The opening's own sweep of the lens: up the left arm past the brace, over the
// crown, down the right arm (artboard units), starting this long after the
// scene's first frame (just after the sun's flare).
const SWEEP: Pt[] = [[1838, 790], [1868, 590], [1935, 420], [2045, 330], [2140, 450], [2178, 640]]
const SWEEP_AT = 2950
const SWEEP_MS = 2600
const smooth = (t: number) => t * t * (3 - 2 * t)
function sweepPoint(t: number): Pt {
  // Catmull-Rom through the points.
  const n = SWEEP.length - 1
  const s = Math.min(n - 1e-6, Math.max(0, t * n))
  const i = Math.floor(s), u = s - i
  const p = (k: number) => SWEEP[Math.min(n, Math.max(0, k))]
  const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)]
  const c = (a: number, b: number, c2: number, d: number) =>
    0.5 * (2 * b + (-a + c2) * u + (2 * a - 5 * b + 4 * c2 - d) * u * u + (-a + 3 * b - 3 * c2 + d) * u * u * u)
  return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]
}

/**
 * The view-source lens: .dh-src (the blueprint) is clipped to a circle that
 * follows the pointer while it is over the art (not the copy), or a finger
 * pressed and dragged over the scene; a ring and a coordinate readout ride
 * along. Eased on animation frames and written straight to the DOM, so React
 * never re-renders. After the opening it sweeps the saguaro once by itself,
 * then a hint stays up until the lens has been used.
 */
function useSourceLens(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scene = ref.current
    const hero = scene?.parentElement
    const src = scene?.querySelector<HTMLElement>('.dh-src')
    const ring = scene?.querySelector<HTMLElement>('.dh-lens')
    const read = scene?.querySelector<HTMLElement>('.dh-lens-read')
    const hint = scene?.querySelector<HTMLElement>('.dh-hint')
    const probe = scene?.querySelector<HTMLElement>('.dh-probe')
    if (!scene || !hero || !src || !ring || !read || !hint || !probe) return
    const col = hero.querySelector<HTMLElement>('.hero-col')
    const wide = window.matchMedia('(min-width: 1024px) and (orientation: landscape)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const store = (k: string, v?: string) => { try { if (v) sessionStorage.setItem(k, v); return sessionStorage.getItem(k) } catch { return null } }

    let W = 0, H = 0, sunX = 0, R = 100
    let x = 0, y = 0, r = 0, tx = 0, ty = 0, tr = 0
    let raf = 0, shown = false, label = ''
    let sweepT0 = 0, sweepTimer = 0
    let inView = true
    let finger: number | null = null
    let last: { cx: number; cy: number; target: EventTarget | null } | null = null

    const measure = () => {
      W = scene.clientWidth
      H = scene.clientHeight
      sunX = probe.offsetLeft
      R = wide.matches ? Math.min(150, Math.max(96, H * 0.16)) : Math.min(124, Math.max(84, W * 0.24))
      ring.style.width = ring.style.height = `${2 * R}px`
    }
    const toScene = ([ax, ay]: Pt): Pt => [sunX + ((ax - 2000) * H) / 1000, (ay * H) / 1000]

    const paint = () => {
      if (r < 0.5) {
        if (shown) { src.style.visibility = 'hidden'; ring.style.opacity = read.style.opacity = '0'; shown = false }
        return
      }
      if (!shown) { src.style.visibility = 'visible'; shown = true }
      src.style.clipPath = `circle(${f1(r)}px at ${f1(x)}px ${f1(y)}px)`
      ring.style.transform = `translate3d(${f1(x - R)}px, ${f1(y - R)}px, 0) scale(${(r / R).toFixed(3)})`
      ring.style.opacity = read.style.opacity = Math.min(1, (r / R) * 1.4).toFixed(2)
      read.style.transform = `translate3d(${f1(x + r * 0.72 + 6)}px, ${f1(y + r * 0.72 + 6)}px, 0)`
      const next = `x ${Math.round(2000 + ((x - sunX) * 1000) / H)}  y ${Math.round((y * 1000) / H)}`
      if (next !== label) read.textContent = label = next
    }

    const tick = (now: number) => {
      raf = 0
      if (sweepT0) {
        const t = (now - sweepT0) / SWEEP_MS
        if (t >= 1) { sweepT0 = 0; tr = 0; showHint() }
        else {
          ;[x, y] = toScene(sweepPoint(smooth(t)))
          tx = x; ty = y
          r = tr = R * (t < 0.14 ? smooth(t / 0.14) : t > 0.8 ? smooth((1 - t) / 0.2) : 1)
        }
      }
      const snap = still.matches
      x += (tx - x) * (snap ? 1 : 0.32)
      y += (ty - y) * (snap ? 1 : 0.32)
      r += (tr - r) * (snap ? 1 : 0.2)
      if (tr === 0 && r < 0.5) r = 0
      paint()
      if (sweepT0 || Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.3) raf = requestAnimationFrame(tick)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const showHint = () => { if (!store('dh-lens')) hint.dataset.on = '' }
    const used = () => { if (!store('dh-lens')) store('dh-lens', '1'); delete hint.dataset.on }

    // Aim the lens at a point on screen, or close it if the point is off the art.
    const aim = (cx: number, cy: number, target: EventTarget | null) => {
      const rect = scene.getBoundingClientRect()
      const lx = cx - rect.left, ly = cy - rect.top
      let on = inView && lx >= 0 && ly >= 0 && lx <= rect.width && ly <= rect.height && target instanceof Node && hero.contains(target)
      if (on && wide.matches && col) {
        const c = col.getBoundingClientRect()
        on = cx > c.right + 24 || cx < c.left - 24
      }
      if (on) {
        if (sweepT0) sweepT0 = 0
        if (r < 0.5) { x = lx; y = ly }
        tx = lx; ty = ly; tr = R
        used()
      } else tr = 0
      hero.classList.toggle('dh-xray', on && finger === null)
      kick()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      last = { cx: e.clientX, cy: e.clientY, target: e.target }
      aim(e.clientX, e.clientY, e.target)
    }
    const onLeave = () => { last = null; tr = 0; hero.classList.remove('dh-xray'); kick() }
    const onScroll = () => { if (last) aim(last.cx, last.cy, last.target) }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      finger = e.pointerId
      aim(e.clientX, e.clientY, e.target)
    }
    const onTouchMove = (e: PointerEvent) => { if (e.pointerId === finger) aim(e.clientX, e.clientY, e.target) }
    const onUp = (e: PointerEvent) => { if (e.pointerId === finger) { finger = null; tr = 0; kick() } }

    measure()
    const ro = new ResizeObserver(() => { measure(); paint() })
    ro.observe(scene)
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (!inView) { sweepT0 = 0; tr = 0; kick() } })
    io.observe(scene)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    hero.addEventListener('pointerdown', onDown)
    hero.addEventListener('pointermove', onTouchMove, { passive: true })
    hero.addEventListener('pointerup', onUp)
    hero.addEventListener('pointercancel', onUp)

    // The opening's sweep, timed from the scene's first frame (its CSS
    // animations' start), so a late hydration doesn't push it back. Skipped on
    // repeat views and under reduced motion, where the hint just shows.
    const seen = document.documentElement.hasAttribute('data-dh-seen')
    if (seen || still.matches) showHint()
    else {
      const flare = scene.querySelector('.dh-flare')?.getAnimations()[0]
      const begun = typeof flare?.startTime === 'number' ? flare.startTime : Number(document.timeline.currentTime ?? 0)
      const wait = Math.max(250, begun + SWEEP_AT - Number(document.timeline.currentTime ?? 0))
      sweepTimer = window.setTimeout(() => {
        store('dh-seen', '1')
        if (!inView || r > 0 || document.hidden) { showHint(); return }
        sweepT0 = performance.now()
        kick()
      }, wait)
    }

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(sweepTimer)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      hero.removeEventListener('pointerdown', onDown)
      hero.removeEventListener('pointermove', onTouchMove)
      hero.removeEventListener('pointerup', onUp)
      hero.removeEventListener('pointercancel', onUp)
      hero.classList.remove('dh-xray')
      // Coming back to this page in the same session (client-side), skip the opening.
      if (store('dh-seen')) document.documentElement.setAttribute('data-dh-seen', '')
    }
  }, [ref])
}

/* ─────────────────────────── the scene ─────────────────────────── */

const noop = () => () => {}

export default function DesertHero() {
  const ref = useRef<HTMLDivElement>(null)
  usePointerParallax(ref)
  useSourceLens(ref)
  // The blueprint's code labels are added after hydration, so they never reach
  // the server HTML: otherwise hex codes and path data are the first words a
  // search engine reads on the homepage, ahead of the H1.
  const labels = useSyncExternalStore(noop, () => true, () => false)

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
          <rect width="4000" height="600" fill="url(#dh-ray)" />
          {BEAMS.map((b) => (
            <path key={b.d} className="dh-beam dh-open" d={b.d} fill="url(#dh-sky)" style={{ '--a': b.from, '--bd': b.delay } as React.CSSProperties} />
          ))}
          <rect y="600" width="4000" height="400" fill="url(#dh-land)" />
        </svg>
        {/* The opening's night: over the sky and ground, under the sun and the stars. */}
        <div className="dh-night dh-open" />
        <div className="dh-stars" />
        <div className="dh-stars dh-stars-2" />
      </div></div>

      {/* The sun itself: a bloom on the horizon behind the saguaro, and the
          one-off flare when the opening finishes. */}
      <div className="dh-plane dh-p-glow"><div className="dh-tilt" data-depth="6">
        <div className="dh-glow" />
        <div className="dh-flare dh-open" />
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
        {/* The range at night, fading as the sun comes up (its own layer, so the fade is composited). */}
        <svg className="dh-layer dh-nightfill dh-nightfill-far dh-open" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false"><path d={FAR} fill="#16110F" /></svg>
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
        <svg className="dh-layer dh-nightfill dh-nightfill-mid dh-open" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false"><path d={MID} fill="#100D0B" /></svg>
      </div></div>

      {/* Scrims darken the sky behind the nav and the copy; they sit under the
          foreground so the saguaro itself is never dimmed. */}
      <div className="dh-scrim-top" />
      <div className="dh-scrim-side" />

      {/* Rim light: the sun catching the foreground skyline, brightest nearest
          it. A stroke along the front ridges' skyline, one plane under them
          (same depth, so it moves with them), so only its outer half shows, as
          a lit edge. It lets the ridges read where they are ink on dusk; on
          desktop it is kept out from behind the copy (globals.css). In the
          opening it runs outward from the saguaro's foot. */}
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
            <path className="dh-rim-draw dh-open" d={RIM_LEFT} pathLength={1} />
            <path className="dh-rim-draw dh-open" d={RIM_RIGHT} pathLength={1} />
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
        {/* Soft backlight hugging the saguaro, in a layer of its own so it can
            fade up with the sunrise without re-blurring every frame. */}
        <svg className="dh-layer dh-halo dh-open" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <defs>
            <filter id="dh-halo" x="-45%" y="-20%" width="190%" height="140%">
              <feGaussianBlur stdDeviation="26" />
            </filter>
          </defs>
          <g transform={BADGE_AT}>
            <path d={BADGE_CACTUS} transform={CACTUS_AT} fill="none" stroke="#FFD9A6" strokeWidth="120" strokeLinejoin="round" opacity="0.6" filter="url(#dh-halo)" />
          </g>
        </svg>
        <div className="dh-embers">
          {EMBERS.map(([x, y, size, d, delay, dx], i) => (
            <span key={i} className="dh-ember" style={{ left: `${x}cqh`, top: `${y}cqh`, '--s': `${size}px`, '--d': `${d}s`, '--dl': `${delay}s`, '--dx': `${dx}cqh` } as React.CSSProperties} />
          ))}
        </div>
        <svg className="dh-layer dh-in-front" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
          <path d={FRONT_LEFT} fill={BRAND_INK} />
          <path d={FRONT_RIGHT} fill={BRAND_INK} />
          <path className="dh-sunlit-fill dh-open" d={FRONT_RIGHT_FACET} fill={BRAND_ACCENT} />
          <g transform={BADGE_AT}>
            <path d={BADGE_MOUNTAINS} fill={BRAND_INK} />
            <path className="dh-facet-small dh-sunlit-fill dh-open" d={FACET_SMALL} fill={BRAND_ACCENT} />
            <path className="dh-sunlit-fill dh-open" d={`${FACET_LEFT} ${FACET_RIGHT}`} fill={BRAND_ACCENT} />
            <g transform={CHEVRONS_AT}>
              <path className="dh-code-chev dh-code-chev-l dh-open" d={CHEVRON_LEFT} fill={BRAND_ACCENT} />
              <path className="dh-code-chev dh-code-chev-r dh-open" d={CHEVRON_RIGHT} fill={BRAND_ACCENT} />
            </g>
            <g transform={CACTUS_AT}>
              <path className="dh-sunlit dh-open" d={BADGE_CACTUS} fill="none" stroke={CACTUS_OUTLINE} strokeWidth="32" strokeLinejoin="round" />
              <path d={BADGE_CACTUS} fill={BRAND_INK} />
              <path className="dh-code dh-code-stripe dh-open" d={STRIPE} pathLength={1} stroke="#FF7A3D" strokeWidth="22" strokeLinecap="round" fill="none" />
              <path className="dh-code dh-code-brace-l dh-open" d={BADGE_BRACE_LEFT} pathLength={1} fill="none" stroke="#FF7A3D" strokeWidth="20" strokeMiterlimit="6" />
              <path className="dh-code dh-code-brace-r dh-open" d={BADGE_BRACE_RIGHT} pathLength={1} fill="none" stroke="#FF7A3D" strokeWidth="20" strokeMiterlimit="6" />
            </g>
          </g>
          <g className="dh-mound">
            <path d={MOUND} fill={BRAND_INK} />
            <path className="dh-sunlit-crest dh-open" d={MOUND_CREST} fill="none" stroke="url(#dh-rim)" strokeWidth="5" opacity="0.8" />
          </g>
        </svg>
      </div></div>

      {/* View source: the same scene as its drawing, shown only inside the lens
          (clipped to it by useSourceLens). Each plane sits at its art plane's
          depth and scroll drift, so the outlines stay on the shapes. */}
      <div className="dh-src">
        <div className="dh-plane dh-p-sky"><div className="dh-tilt" data-depth="6">
          <svg className="dh-layer dh-in-sky" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
            <path className="bp-grid" d={GRID(50)} />
            <path className="bp-grid bp-grid-major" d={GRID(200)} />
            <path className="bp-guide" d={RAY_EDGES} />
            {SKY_STOPS.map(([s]) => <circle key={s} className="bp-ring" cx="2000" cy="600" r={f1(s * 1680)} />)}
            <path className="bp-guide bp-horizon" d="M0,600 H4000" />
            <path className="bp-line" d="M1968,600 H2032 M2000,568 V632" />
          </svg>
          {labels && (
          <div className="dh-layer bp-tags dh-in-sky">
            {SKY_STOPS.slice(0, 3).map(([s, c]) => {
              const [x, y] = at(60, s * 1680)
              return <span key={s} className="bp-tag" style={tag(x + 12, y, 'l', 'm')}><b className="bp-swatch" style={{ background: c }} />{c} <em>{s}</em></span>
            })}
            <span className="bp-tag" style={tag(2200, 594, 'l', 'b')}>horizon <em>y=600</em></span>
          </div>
          )}
        </div></div>
        <div className="dh-plane dh-p-far"><div className="dh-tilt" data-depth="12">
          <svg className="dh-layer dh-in-far" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
            <path className="bp-line bp-line-far" d={FAR} />
            <path className="bp-node-sm" d={FAR_MARKS} />
          </svg>
        </div></div>
        <div className="dh-plane dh-p-mid"><div className="dh-tilt" data-depth="20">
          <svg className="dh-layer dh-in-mid" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
            <path className="bp-line bp-line-mid" d={MID} />
            {SAGUAROS.map((s, i) => <path key={i} d={s.d} className={`bp-line bp-line-mid ${s.cls}`} />)}
            <path className="bp-node-sm" d={MID_MARKS} />
          </svg>
          {labels && (
          <div className="dh-layer bp-tags dh-in-mid">
            <span className="bp-tag" style={tag(2540, 526, 'l', 'b')}><i>const</i> MID = poly(<em>`0,1000 0,548…`</em>)</span>
          </div>
          )}
        </div></div>
        <div className="dh-plane dh-p-front"><div className="dh-tilt" data-depth="34">
          <svg className="dh-layer dh-in-front" viewBox={VIEWBOX} preserveAspectRatio="none" focusable="false">
            <path className="bp-line" d={`${FRONT_LEFT} ${FRONT_RIGHT} ${FRONT_RIGHT_FACET}`} />
            <path className="bp-node" d={FRONT_MARKS} />
            <path className="bp-node-in" d={FRONT_MARKS} />
            <g transform={BADGE_AT}>
              <path className="bp-line" d={`${BADGE_MOUNTAINS} ${FACET_LEFT} ${FACET_RIGHT}`} />
              <path className="bp-line dh-facet-small" d={FACET_SMALL} />
              <path className="bp-line" d={BADGE_CHEVRONS} transform={CHEVRONS_AT} />
              <path className="bp-node" d={BADGE_MARKS} />
              <path className="bp-node-in" d={BADGE_MARKS} />
              <g transform={CACTUS_AT}>
                <path className="bp-line" d={BADGE_CACTUS} />
                <path className="bp-code" d={`${STRIPE} ${BADGE_BRACE_LEFT} ${BADGE_BRACE_RIGHT}`} />
                <path className="bp-handle" d={BRACE_HANDLES.map(([a, c]) => `M${a[0]},${a[1]} L${c[0]},${c[1]}`).join('')} />
                <path className="bp-cp" d={marks(BRACE_HANDLES.map(([, c]) => c))} />
                <path className="bp-node" d={CACTUS_MARKS} />
                <path className="bp-node-in" d={CACTUS_MARKS} />
              </g>
            </g>
            <path className="bp-line dh-mound" d={MOUND} />
            {/* The saguaro selected, as in a vector editor, with leaders to its labels. */}
            <path className="bp-sel" d={`M${SEL.l},${SEL.b} V${SEL.t} H${SEL.r} V${SEL.b}`} />
            <path className="bp-sel-h" d={SEL_HANDLES} />
            <path className="bp-sel-h-in" d={SEL_HANDLES} />
            <path className="bp-leader" d="M2000,362 H2194 M1867.5,588 H1804" />
            <path className="bp-cp" d={marks([[2000, 362], [1867.5, 588]])} />
          </svg>
          {labels && (
          <div className="dh-layer bp-tags dh-in-front">
            <span className="bp-pill" style={tag(2000, SEL.t - 10, 'c', 'b')}>&lt;path&gt; saguaro · {CACTUS_NODES.anchors.length} nodes</span>
            <span className="bp-tag" style={tag(2200, 362, 'l', 'm')}><i>&lt;path</i> d=<em>&quot;{STRIPE}&quot;</em><i> /&gt;</i></span>
            <span className="bp-tag" style={tag(1798, 588, 'r', 'm')}>d=<em>&quot;…<i>C</i>383,458 380,463 372,468&quot;</em></span>
          </div>
          )}
        </div></div>
      </div>

      {/* The lens's ring and coordinate readout, and the hint to try it. */}
      <div className="dh-lens" />
      <div className="dh-lens-read" />
      <div className="dh-hint">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="6.5" cy="6.5" r="5" /><path d="M10.2 10.2 15 15" /></svg>
        {/* Text comes from CSS (content: attr(data-label)), so it stays out of the indexed page text. */}
        <span className="dh-hint-long" data-label="hover the desert to view its source" />
        <span className="dh-hint-short" data-label="hover to view source" />
        <span className="dh-hint-touch" data-label="drag to view source" />
      </div>
      {/* Marks --sun-x, so the lens can map the pointer to artboard units. */}
      <i className="dh-probe" />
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

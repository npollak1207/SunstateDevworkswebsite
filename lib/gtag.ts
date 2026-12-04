export const GADS_ID = 'AW-18140545756'
// Google Analytics 4 property "sunstatedevworks.com" (web stream 16288105211).
export const GA_ID = 'G-64TRS7M052'

// Inline bootstrap rendered in <head> by the root layout: defines window.gtag
// right away so calls made before gtag.js arrives (e.g. /lp conversions) are
// queued in dataLayer and sent once it loads (see components/GoogleAds.tsx).
// One gtag.js serves both Google Ads and Analytics; GA's enhanced measurement
// also records client-side page changes, so no per-route page_view is needed.
export const GTAG_BOOTSTRAP = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GADS_ID}');gtag('config','${GA_ID}');`

/** Send a GA4 event. Queued until gtag.js loads; a no-op on the server. Never pass names, emails or phone numbers. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void }
  w.gtag?.('event', name, { send_to: GA_ID, ...params })
}

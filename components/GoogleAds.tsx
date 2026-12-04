'use client'
import { useEffect } from 'react'
import { GADS_ID, trackEvent } from '@/lib/gtag'

const INTERACTIONS = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'] as const

let loaded = false

/**
 * Loads the Google tag (gtag.js, for Google Ads and Analytics) without costing
 * page speed, and reports taps on phone links to Analytics as phone_call.
 *
 * gtag.js is ~170 KB of script and sets third-party cookies, so for ordinary
 * visits it waits for the first sign of a real person (scroll, tap, key, mouse
 * move). Visits that come from an ad click (gclid / gbraid / wbraid in the URL)
 * and the paid landing page (/lp) load it immediately so the click is captured
 * for conversion attribution before any client-side navigation drops the URL
 * params.
 */
export default function GoogleAds() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"]')
      if (a && !window.location.pathname.startsWith('/lp')) trackEvent('phone_call', { page: window.location.pathname })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    const load = () => {
      if (loaded) return
      loaded = true
      INTERACTIONS.forEach((e) => window.removeEventListener(e, load))
      const s = document.createElement('script')
      s.async = true
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`
      document.head.appendChild(s)
    }

    const fromAd = /[?&](gclid|gbraid|wbraid)=/.test(window.location.search) || window.location.pathname.startsWith('/lp')
    if (fromAd) { load(); return }

    INTERACTIONS.forEach((e) => window.addEventListener(e, load, { passive: true }))
    return () => INTERACTIONS.forEach((e) => window.removeEventListener(e, load))
  }, [])

  return null
}

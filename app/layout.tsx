import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google'
import ConditionalLayout from '@/components/ConditionalLayout'
import StructuredData from '@/components/StructuredData'
import GoogleAds from '@/components/GoogleAds'
import { Analytics } from '@vercel/analytics/next'
import { GTAG_BOOTSTRAP } from '@/lib/gtag'

const display = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800', '900'], variable: '--f-display', display: 'swap' })
// Italic only: every serif use on the site is the italic accent (.serif-em, quotes).
const serif = Instrument_Serif({ subsets: ['latin'], weight: ['400'], style: ['italic'], variable: '--f-serif', display: 'swap' })
const body = Inter({ subsets: ['latin'], variable: '--f-body', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://sunstatedevworks.com'),
  title: {
    default: 'Sunstate DevWorks | Custom Web & Mobile Development, Phoenix AZ',
    template: '%s | Sunstate DevWorks',
  },
  description: "Phoenix-area custom web design, iOS app development, branding & AI automation. Hand-coded, no templates, 100% code ownership. Serving Gilbert, Scottsdale, Chandler, Mesa, Tempe & all of metro Phoenix.",
  keywords: [
    // Core service + city combos
    'web design Phoenix AZ',
    'web design Gilbert AZ',
    'web design Scottsdale AZ',
    'web design Chandler AZ',
    'web design Mesa AZ',
    'web design Tempe AZ',
    'web design Peoria AZ',
    'web design Glendale AZ',
    'web design Queen Creek AZ',
    'web design Surprise AZ',
    'web design Paradise Valley AZ',
    'web design Ahwatukee AZ',
    // Web development variants
    'custom website design Phoenix Arizona',
    'custom web development Gilbert AZ',
    'website developer Phoenix AZ',
    'web developer Chandler AZ',
    'Next.js developer Arizona',
    'small business website Phoenix AZ',
    'small business website Gilbert AZ',
    'affordable web design Phoenix AZ',
    // Mobile
    'mobile app development Phoenix AZ',
    'iOS app development Gilbert AZ',
    'iOS app developer Arizona',
    'mobile app developer Phoenix',
    'React Native developer Arizona',
    // Branding
    'branding agency Phoenix AZ',
    'branding agency Gilbert AZ',
    'logo design Phoenix Arizona',
    'brand identity design Scottsdale',
    // AI
    'AI automation Phoenix AZ',
    'AI integration Gilbert AZ',
    'business automation Arizona',
    'chatbot development Phoenix',
    // Agency / general
    'web design agency Phoenix AZ',
    'digital agency Gilbert Arizona',
    'East Valley web design agency',
    'no WordPress custom code Arizona',
    'hand coded website Phoenix',
  ],
  authors: [{ name: 'Sunstate DevWorks', url: 'https://sunstatedevworks.com' }],
  creator: 'Sunstate DevWorks',
  publisher: 'Sunstate DevWorks',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sunstatedevworks.com',
    siteName: 'Sunstate DevWorks',
    title: 'Sunstate DevWorks | Custom Web & Mobile Development, Phoenix AZ',
    description: "Phoenix-area custom web design, iOS apps, branding & AI automation. Hand-coded, no templates, 100% yours. Serving Gilbert, Scottsdale, Chandler, Mesa, Tempe & all of metro Phoenix.",
    // Share image comes from app/opengraph-image.tsx.
  },
  // Title, description and image fall back to each page's Open Graph tags.
  twitter: {
    card: 'summary_large_image',
  },
  // './' resolves against each page's own path, so a page that forgets to set
  // a canonical points at itself instead of at the homepage.
  alternates: {
    canonical: './',
  },
  // Icons are provided by the App Router file conventions (app/icon.svg,
  // app/icon.png, app/favicon.ico, app/apple-icon.png). Next appends a content
  // hash to each generated <link>, so updated art busts the browser cache.
  verification: {
    google: 'is2iqI8ep5uW2w9elE6ctKxK6N-Y2m_mFfcvngJIpQM',
  },
}

// viewportFit 'cover' lets the fixed nav paint edge-to-edge behind the notch /
// status bar on phones instead of being letterboxed below it. The nav adds
// env(safe-area-inset-top) padding of its own so content stays clear.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f1ea',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      // suppressHydrationWarning: the script below may add data-dh-seen before React hydrates.
      <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Ads: gtag() is defined immediately; gtag.js itself is loaded by <GoogleAds />. */}
        <script dangerouslySetInnerHTML={{ __html: GTAG_BOOTSTRAP }} />
        {/* The home hero's opening plays once per session (components/DesertHero.tsx):
            after that, mark the page before its first paint so it is skipped. */}
        <script dangerouslySetInnerHTML={{ __html: "try{sessionStorage.getItem('dh-seen')&&document.documentElement.setAttribute('data-dh-seen','')}catch(e){}" }} />
        {/* Without JS, scroll reveals would stay hidden — show everything instead. */}
        <noscript><style>{'.rv{opacity:1!important;transform:none!important}'}</style></noscript>
      </head>
      <body>
      <StructuredData />
      <GoogleAds />
      <ConditionalLayout>{children}</ConditionalLayout>
      {/* Vercel Web Analytics: cookie-free page views, so we can see which pages lead to inquiries. */}
      <Analytics />
      </body>
      </html>
  )
}
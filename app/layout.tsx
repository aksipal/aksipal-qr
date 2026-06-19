import type { Metadata, Viewport } from 'next'
import { Fraunces } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { siteConfig } from '@/lib/site'
import { GrainOverlay } from '@/components/layout/GrainOverlay'
import { SkipLink } from '@/components/layout/SkipLink'
import { CookieConsent } from '@/components/layout/CookieConsent'
import { AksipalSignature } from '@/components/layout/AksipalSignature'

// Display: Fraunces (variable, optik boyutlu serif — premium "tek fark").
const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz', 'SOFT', 'WONK'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Aksipal QR Menü — Ücretsiz, Sınırsız ve Kalıcı QR Menü',
    template: '%s · Aksipal QR Menü',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: 'Aksipal', url: siteConfig.brand.href }],
  creator: 'Aksipal',
  publisher: 'Aksipal',
  keywords: [
    'qr menü',
    'ücretsiz qr menü',
    'dijital menü',
    'restoran menüsü',
    'kafe menüsü',
    'qr kod menü',
    'karekod menü',
    'Aksipal',
  ],
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: 'tr_TR',
    alternateLocale: ['en_US'],
    url: siteConfig.url,
    title: 'Aksipal QR Menü — Ücretsiz, Sınırsız ve Kalıcı QR Menü',
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aksipal QR Menü',
    description: siteConfig.description,
  },
  appleWebApp: {
    capable: true,
    title: 'Aksipal',
    statusBarStyle: 'black-translucent',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#0E0D0B' }],
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className={`theme-gold ${fraunces.variable} ${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <SkipLink />
        {children}
        <GrainOverlay />
        <AksipalSignature />
        <CookieConsent />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { buildOrganizationJsonLd } from '@/lib/jsonld'
import { MeshBackground } from '@/components/layout/MeshBackground'
import { LandingNav } from '@/components/landing/LandingNav'
import { Hero } from '@/components/landing/Hero'
import { FeatureGrid } from '@/components/landing/FeatureGrid'
import { ComparisonTable } from '@/components/landing/ComparisonTable'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { Faq } from '@/components/landing/Faq'
import { FinalCta } from '@/components/landing/FinalCta'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Ücretsiz QR Kod Restoran & Kafe Menüsü Oluştur',
  description:
    'Aksipal ile restoranınıza özel premium QR menüyü ücretsiz hazırlayın. Sınırsız ürün, sınırsız dil, kalıcı QR kod. Google ile 2 dakikada başlayın.',
  alternates: { canonical: '/qr' },
  openGraph: {
    title: 'Ücretsiz QR Kod Restoran Menüsü | Aksipal',
    description:
      'Sınırsız, kalıcı ve premium QR menü. Bir kez bas, yıllarca kullan.',
    url: '/qr',
  },
}

export default function LandingPage() {
  const orgJsonLd = buildOrganizationJsonLd()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <MeshBackground />
      <LandingNav />
      <main id="icerik">
        <Hero />
        <FeatureGrid />
        <ComparisonTable />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}

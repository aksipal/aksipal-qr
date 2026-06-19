import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { getMenu, getAllSlugs } from '@/lib/menu-service'
import { buildRestaurantMenuJsonLd } from '@/lib/jsonld'
import { t } from '@/lib/i18n'
import { MenuView } from '@/components/menu/MenuView'

// generateMetadata + sayfa tek bir veri okumasını paylaşsın (Neon → mock fallback).
const loadMenu = cache((slug: string) => getMenu(slug))

// Aşama 1'de menü kaydı sabit: yalnızca üretilen slug'lar geçerli, gerisi
// gerçek 404 döner (soft-404 önlenir). Aşama 2'de DB'ye geçince true yapılır.
export const dynamicParams = false

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs()
  return slugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const menu = await loadMenu(params.slug)
  if (!menu) return {}

  const { business } = menu
  const title = `${business.name} — Menü`
  const description = t(business.tagline, business.defaultLang)
  const url = `/m/${business.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  }
}

export default async function MenuPage({ params }: Props) {
  const menu = await loadMenu(params.slug)
  if (!menu) notFound()

  const jsonLd = buildRestaurantMenuJsonLd(menu)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MenuView menu={menu} />
    </>
  )
}

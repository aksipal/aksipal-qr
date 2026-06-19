import type { Menu } from './types'
import { t } from './i18n'
import { absoluteUrl } from './site'
import { groupByCategory } from './data'

/** schema.org Diet eşlemesi (varsa). */
const dietMap: Record<string, string> = {
  vegan: 'https://schema.org/VeganDiet',
  vejetaryen: 'https://schema.org/VegetarianDiet',
  glutensiz: 'https://schema.org/GlutenFreeDiet',
}

/**
 * Restaurant → hasMenu → MenuSection → MenuItem → Offer zinciri.
 * Google zengin sonuçları için gerekli yapıyı üretir.
 */
export function buildRestaurantMenuJsonLd(menu: Menu) {
  const { business } = menu
  const url = absoluteUrl(`/m/${business.slug}`)
  const grouped = groupByCategory(menu)

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: business.name,
    description: t(business.tagline, business.defaultLang),
    url,
    ...(business.phone && { telephone: business.phone }),
    priceRange: '₺₺',
    servesCuisine: ['Turkish', 'Mediterranean'],
    ...(business.address && {
      address: {
        '@type': 'PostalAddress',
        ...(business.address.street && { streetAddress: business.address.street }),
        ...(business.address.district && { addressLocality: business.address.district }),
        ...(business.address.city && { addressRegion: business.address.city }),
        ...(business.address.postalCode && { postalCode: business.address.postalCode }),
        addressCountry: business.address.country ?? 'TR',
      },
    }),
    hasMenu: {
      '@type': 'Menu',
      name: `${business.name} Menü`,
      inLanguage: business.defaultLang,
      hasMenuSection: grouped.map(({ category, items }) => ({
        '@type': 'MenuSection',
        name: t(category.name, business.defaultLang),
        hasMenuItem: items.map((item) => ({
          '@type': 'MenuItem',
          name: t(item.name, business.defaultLang),
          description: t(item.desc, business.defaultLang),
          ...(item.tags.some((tag) => dietMap[tag]) && {
            suitableForDiet: item.tags
              .map((tag) => dietMap[tag])
              .filter(Boolean),
          }),
          offers: {
            '@type': 'Offer',
            price: item.price.toFixed(2),
            priceCurrency: 'TRY',
            availability: item.soldOut
              ? 'https://schema.org/OutOfStock'
              : 'https://schema.org/InStock',
          },
        })),
      })),
    },
  }
}

/** Ana sayfa / kuruluş için Organization + WebSite şeması. */
export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Aksipal',
    url: absoluteUrl('/'),
    description:
      'Restoran ve kafeler için ücretsiz, sınırsız ve kalıcı QR menü platformu.',
    sameAs: ['https://aksipal.com'],
  }
}

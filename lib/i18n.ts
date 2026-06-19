import type { Lang, ItemTag, Localized } from './types'

/** Bir Localized değerden aktif dile göre metni seçer. */
export function t(value: Localized, lang: Lang): string {
  return value[lang] ?? value.tr
}

/** Etiket (tag) çevirileri ve renk niyeti. */
export const tagLabels: Record<ItemTag, Localized> = {
  popüler: { tr: 'Popüler', en: 'Popular' },
  'şefin önerisi': { tr: 'Şefin Önerisi', en: "Chef's Pick" },
  yeni: { tr: 'Yeni', en: 'New' },
  vejetaryen: { tr: 'Vejetaryen', en: 'Vegetarian' },
  vegan: { tr: 'Vegan', en: 'Vegan' },
  glutensiz: { tr: 'Glutensiz', en: 'Gluten-free' },
  acı: { tr: 'Acı', en: 'Spicy' },
}

/** Etiket görsel niyeti: accent (vurgulu) ya da neutral. */
export const tagIntent: Record<ItemTag, 'accent' | 'veg' | 'spicy' | 'neutral'> = {
  popüler: 'accent',
  'şefin önerisi': 'accent',
  yeni: 'accent',
  vejetaryen: 'veg',
  vegan: 'veg',
  glutensiz: 'neutral',
  acı: 'spicy',
}

/** Menü (müşteri) arayüzü metinleri. */
export const menuStrings = {
  soldOut: { tr: 'Tükendi', en: 'Sold out' },
  chefSpotlight: { tr: 'Şefin Önerisi', en: "Chef's Spotlight" },
  searchPlaceholder: { tr: 'Menüde ara…', en: 'Search the menu…' },
  noResults: { tr: 'Sonuç bulunamadı', en: 'No results found' },
  callWaiter: { tr: 'Garson Çağır', en: 'Call Waiter' },
  allCategories: { tr: 'Tümü', en: 'All' },
  poweredBy: { tr: 'Aksipal ile hazırlandı', en: 'Powered by Aksipal' },
  menuLabel: { tr: 'Menü', en: 'Menu' },
  open: { tr: 'Açık', en: 'Open' },
  backToTop: { tr: 'Yukarı', en: 'Top' },
} satisfies Record<string, Localized>

/** Genel / landing arayüzü metinleri. */
export const ui = {
  designedBy: { tr: 'Tasarım: Aksipal', en: 'Designed by Aksipal' },
  free: { tr: 'Ücretsiz', en: 'Free' },
  startNow: { tr: 'Google ile başla', en: 'Start with Google' },
  seeDemo: { tr: 'Canlı örneği gör', en: 'See live demo' },
} satisfies Record<string, Localized>

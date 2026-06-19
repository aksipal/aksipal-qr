export type Lang = 'tr' | 'en'

export type ThemeId = 'gold' | 'olive' | 'ember' | 'teal' | 'plum' | 'copper'

export type ItemTag =
  | 'popüler'
  | 'şefin önerisi'
  | 'yeni'
  | 'vejetaryen'
  | 'vegan'
  | 'glutensiz'
  | 'acı'

/** TR/EN değerleri bir arada taşıyan yerelleştirme yapısı. */
export interface Localized {
  tr: string
  en: string
}

export interface MenuCategory {
  id: string
  name: Localized
  /** lucide-react ikon anahtarı (lib/icons.ts) */
  icon: string
}

export interface MenuItem {
  id: string
  categoryId: string
  name: Localized
  desc: Localized
  /** Türk Lirası cinsinden fiyat (kuruşsuz, tam sayı). */
  price: number
  tags: ItemTag[]
  /** Gerçek fotoğraf URL'si (opsiyonel). Yoksa şık bir placeholder üretilir. */
  image?: string
  /** İngilizce görsel arama ipucu (fotoğraf eklenecekse rehber). */
  imageHint?: string
  /** Bu ürün için görsel kart gösterilsin mi (placeholder/foto). */
  photo?: boolean
  soldOut?: boolean
  /** Menüde tek bir "Şefin spot ışığı" kartı olarak öne çıkar. */
  featured?: boolean
}

export interface BusinessHours {
  /** "Pzt–Cum", "Hafta sonu" gibi etiket */
  label: Localized
  value: string
}

export interface Business {
  slug: string
  name: string
  tagline: Localized
  theme: ThemeId
  /** Logo yoksa baş harflerden monogram üretilir. */
  logoText: string
  /** Gerçek logo URL'si (opsiyonel). */
  logoUrl?: string
  currencySymbol: string
  phone?: string
  address?: {
    street?: string
    city?: string
    district?: string
    postalCode?: string
    country?: string
    mapUrl?: string
  }
  hours?: BusinessHours[]
  social?: {
    instagram?: string
    website?: string
  }
  /** Menüde gösterilecek diller. */
  langs: Lang[]
  defaultLang: Lang
}

export interface Menu {
  business: Business
  categories: MenuCategory[]
  items: MenuItem[]
}

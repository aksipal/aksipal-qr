import type { Lang } from './types'

/** Fiyatı yerel biçimde, para simgesiyle döndürür. Örn. "₺ 245". */
export function formatPrice(value: number, symbol = '₺'): string {
  const formatted = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 0,
  }).format(value)
  return `${symbol}${formatted}`
}

/** Sadece sayıyı yerel biçimde döndürür (tabular hizalama için). */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(value)
}

export function langName(lang: Lang): string {
  return lang === 'tr' ? 'Türkçe' : 'English'
}

export function langShort(lang: Lang): string {
  return lang === 'tr' ? 'TR' : 'EN'
}

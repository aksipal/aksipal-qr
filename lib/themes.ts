import type { ThemeId } from './types'

export interface ThemeOption {
  id: ThemeId
  /** CSS sınıfı (globals.css içindeki .theme-*) */
  className: string
  label: Localized
  /** Önizleme noktası için ana renk (hex). */
  swatch: string
  /** Hangi sektöre uygun — panelde ipucu olarak gösterilir. */
  hint: Localized
}

interface Localized {
  tr: string
  en: string
}

export const themes: ThemeOption[] = [
  {
    id: 'gold',
    className: 'theme-gold',
    label: { tr: 'Altın', en: 'Gold' },
    swatch: '#D9A441',
    hint: { tr: 'Fine dining · kafe', en: 'Fine dining · café' },
  },
  {
    id: 'olive',
    className: 'theme-olive',
    label: { tr: 'Zeytin', en: 'Olive' },
    swatch: '#9CB46A',
    hint: { tr: 'Vegan · sağlıklı', en: 'Vegan · healthy' },
  },
  {
    id: 'ember',
    className: 'theme-ember',
    label: { tr: 'Ateş', en: 'Ember' },
    swatch: '#E0563B',
    hint: { tr: 'Izgara · kebap · et', en: 'Grill · kebab · meat' },
  },
  {
    id: 'teal',
    className: 'theme-teal',
    label: { tr: 'Deniz', en: 'Teal' },
    swatch: '#4FB3B0',
    hint: { tr: 'Balık · deniz ürünleri', en: 'Fish · seafood' },
  },
  {
    id: 'plum',
    className: 'theme-plum',
    label: { tr: 'Erik', en: 'Plum' },
    swatch: '#B07CC6',
    hint: { tr: 'Bar · şarap · fine dining', en: 'Bar · wine · fine dining' },
  },
  {
    id: 'copper',
    className: 'theme-copper',
    label: { tr: 'Bakır', en: 'Copper' },
    swatch: '#C98A5E',
    hint: { tr: 'Kahve · roastery', en: 'Coffee · roastery' },
  },
]

export const themeClassMap: Record<ThemeId, string> = themes.reduce(
  (acc, t) => ({ ...acc, [t.id]: t.className }),
  {} as Record<ThemeId, string>,
)

export function themeClass(id: ThemeId): string {
  return themeClassMap[id] ?? 'theme-gold'
}

import {
  Coffee,
  Croissant,
  UtensilsCrossed,
  Sandwich,
  Salad,
  CakeSlice,
  CupSoda,
  GlassWater,
  Soup,
  Fish,
  type LucideIcon,
} from 'lucide-react'

/** Kategori ikon anahtarı → lucide bileşeni. */
export const categoryIcons: Record<string, LucideIcon> = {
  coffee: Coffee,
  croissant: Croissant,
  utensils: UtensilsCrossed,
  sandwich: Sandwich,
  salad: Salad,
  cake: CakeSlice,
  soda: CupSoda,
  glass: GlassWater,
  soup: Soup,
  fish: Fish,
}

export function getCategoryIcon(key: string): LucideIcon {
  return categoryIcons[key] ?? UtensilsCrossed
}

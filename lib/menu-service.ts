import type { Menu } from './types'
import { getMenuBySlug, getAllMenuSlugs } from './data'
import { isDbConfigured } from './db'

/**
 * Menüyü getirir. DATABASE_URL tanımlıysa önce Neon'dan dener; bulunamazsa
 * (veya DB yapılandırılmadıysa) yerleşik mock veriye düşer.
 * Böylece DB kurulmadan da uygulama çalışır, kurulduktan sonra otomatik geçer.
 */
export async function getMenu(slug: string): Promise<Menu | null> {
  if (isDbConfigured) {
    const { getMenuBySlugFromDb } = await import('./db/queries')
    const fromDb = await getMenuBySlugFromDb(slug)
    if (fromDb) return fromDb
  }
  return getMenuBySlug(slug)
}

export async function getAllSlugs(): Promise<{ slug: string; updatedAt: Date }[]> {
  if (isDbConfigured) {
    const { getAllMenuSlugsFromDb } = await import('./db/queries')
    const fromDb = await getAllMenuSlugsFromDb()
    if (fromDb.length > 0) return fromDb
  }
  return getAllMenuSlugs()
}

'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Menu } from '@/lib/types'
import { slugify } from '@/lib/slug'
import { getOwnerId } from '@/lib/owner'
import {
  isSlugAvailable,
  ensureUniqueSlug,
  getBusinessIdByOwner,
  createBusinessWithStarter,
  saveFullMenu,
} from '@/lib/db/queries'

/** Onboarding'de canlı slug uygunluk kontrolü. */
export async function checkSlugAction(
  raw: string,
): Promise<{ slug: string; available: boolean }> {
  const slug = slugify(raw)
  if (slug.length < 3) return { slug, available: false }
  const available = await isSlugAvailable(slug)
  return { slug, available }
}

/** Yeni menü oluşturur (giriş yapmış kullanıcı için). */
export async function createMenuAction(formData: FormData): Promise<void> {
  const ownerId = await getOwnerId()
  if (!ownerId) redirect('/giris')

  // Zaten bir işletmesi varsa panele dön.
  const existing = await getBusinessIdByOwner(ownerId)
  if (existing) redirect('/panel')

  const name = String(formData.get('name') ?? '').trim().slice(0, 80)
  const base = slugify(String(formData.get('slug') ?? '') || name)
  if (!name || base.length < 3) redirect('/panel')

  const slug = await ensureUniqueSlug(base)
  await createBusinessWithStarter({ ownerId, name, slug })

  revalidatePath('/panel')
  revalidatePath(`/m/${slug}`)
  redirect('/panel')
}

/** Menünün tamamını kaydeder. */
export async function saveMenuAction(
  menu: Menu,
): Promise<{ ok: boolean; error?: string }> {
  const ownerId = await getOwnerId()
  if (!ownerId) return { ok: false, error: 'auth' }

  const res = await saveFullMenu(ownerId, menu)
  if (res.ok) {
    revalidatePath(`/m/${menu.business.slug}`)
    revalidatePath('/panel')
  }
  return res
}

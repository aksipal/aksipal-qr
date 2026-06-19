import { eq, asc, inArray } from 'drizzle-orm'
import { db } from '.'
import { businesses, categories, items, users } from './schema'
import type { Business, Menu, MenuCategory, MenuItem } from '@/lib/types'

/** DB satırlarını uygulamanın `Menu` şekline dönüştürür. */
export async function getMenuBySlugFromDb(slug: string): Promise<Menu | null> {
  if (!db) return null

  const [biz] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.slug, slug))
    .limit(1)
  if (!biz) return null

  const cats = await db
    .select()
    .from(categories)
    .where(eq(categories.businessId, biz.id))
    .orderBy(asc(categories.sortOrder))

  const catIds = cats.map((c) => c.id)
  const rows =
    catIds.length > 0
      ? await db
          .select()
          .from(items)
          .where(inArray(items.categoryId, catIds))
          .orderBy(asc(items.sortOrder))
      : []

  const business: Business = {
    slug: biz.slug,
    name: biz.name,
    tagline: { tr: biz.taglineTr, en: biz.taglineEn },
    theme: biz.theme,
    logoText: biz.logoText,
    logoUrl: biz.logoUrl ?? undefined,
    currencySymbol: biz.currencySymbol,
    phone: biz.phone ?? undefined,
    address: biz.address ?? undefined,
    hours: biz.hours ?? undefined,
    social: biz.social ?? undefined,
    langs: biz.langs,
    defaultLang: biz.defaultLang,
  }

  const menuCategories: MenuCategory[] = cats.map((c) => ({
    id: c.id,
    name: { tr: c.nameTr, en: c.nameEn },
    icon: c.icon,
  }))

  const menuItems: MenuItem[] = rows.map((r) => ({
    id: r.id,
    categoryId: r.categoryId,
    name: { tr: r.nameTr, en: r.nameEn },
    desc: { tr: r.descTr, en: r.descEn },
    price: r.price,
    tags: r.tags,
    image: r.imageUrl ?? undefined,
    imageHint: r.imageHint ?? undefined,
    photo: r.photo,
    soldOut: r.isSoldOut,
    featured: r.isFeatured,
  }))

  return { business, categories: menuCategories, items: menuItems }
}

export async function getAllMenuSlugsFromDb(): Promise<
  { slug: string; updatedAt: Date }[]
> {
  if (!db) return []
  const rows = await db
    .select({ slug: businesses.slug, createdAt: businesses.createdAt })
    .from(businesses)
  return rows.map((r) => ({ slug: r.slug, updatedAt: r.createdAt }))
}

/** Google ile ilk girişte kullanıcıyı oluşturur/günceller. */
export async function upsertUser(input: {
  googleId?: string | null
  email: string
  name?: string | null
  image?: string | null
}): Promise<string | null> {
  if (!db) return null
  const [row] = await db
    .insert(users)
    .values({
      googleId: input.googleId ?? null,
      email: input.email,
      name: input.name ?? null,
      image: input.image ?? null,
    })
    .onConflictDoUpdate({
      target: users.email,
      set: {
        googleId: input.googleId ?? null,
        name: input.name ?? null,
        image: input.image ?? null,
      },
    })
    .returning({ id: users.id })
  return row?.id ?? null
}

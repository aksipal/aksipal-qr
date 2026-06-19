import { eq, asc, inArray } from 'drizzle-orm'
import { db } from '.'
import { businesses, categories, items, users } from './schema'
import type {
  Business,
  Menu,
  MenuCategory,
  MenuItem,
  ItemTag,
  ThemeId,
} from '@/lib/types'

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

/* ===================================================================
   PANEL — sahiplik & yazma işlemleri (Aşama 2)
   =================================================================== */

export async function getUserIdByEmail(email: string): Promise<string | null> {
  if (!db) return null
  const [u] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1)
  return u?.id ?? null
}

/** E-posta/şifre girişinde doğrulama için kullanıcıyı getirir. */
export async function getUserAuthByEmail(
  email: string,
): Promise<{ id: string; name: string | null; passwordHash: string | null } | null> {
  if (!db) return null
  const [u] = await db
    .select({ id: users.id, name: users.name, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.email, email))
    .limit(1)
  return u ?? null
}

/** E-posta/şifre ile yeni kullanıcı oluşturur. */
export async function createUserWithPassword(input: {
  email: string
  name: string
  passwordHash: string
}): Promise<{ ok: true; id: string } | { ok: false; error: 'exists' | 'db' }> {
  if (!db) return { ok: false, error: 'db' }
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, input.email))
    .limit(1)
  if (existing) return { ok: false, error: 'exists' }
  const [u] = await db
    .insert(users)
    .values({ email: input.email, name: input.name, passwordHash: input.passwordHash })
    .returning({ id: users.id })
  return { ok: true, id: u.id }
}

export async function getBusinessIdByOwner(
  ownerId: string,
): Promise<{ id: string; slug: string } | null> {
  if (!db) return null
  const [b] = await db
    .select({ id: businesses.id, slug: businesses.slug })
    .from(businesses)
    .where(eq(businesses.ownerId, ownerId))
    .limit(1)
  return b ?? null
}

export async function isSlugAvailable(slug: string): Promise<boolean> {
  if (!db) return false
  const [b] = await db
    .select({ id: businesses.id })
    .from(businesses)
    .where(eq(businesses.slug, slug))
    .limit(1)
  return !b
}

/** base slug alınmışsa -2, -3… ekleyerek boş bir slug bulur. */
export async function ensureUniqueSlug(base: string): Promise<string> {
  if (!db) return base
  let slug = base
  let n = 1
  // sonsuz döngüye karşı makul üst sınır
  while (n < 1000 && !(await isSlugAvailable(slug))) {
    n += 1
    slug = `${base}-${n}`
  }
  return slug
}

/** DB satırlarını uygulamanın `Menu` şekline çevirir. */
function assembleMenu(
  biz: typeof businesses.$inferSelect,
  cats: (typeof categories.$inferSelect)[],
  rows: (typeof items.$inferSelect)[],
): Menu {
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

export async function getMenuByOwnerId(ownerId: string): Promise<Menu | null> {
  if (!db) return null
  const [biz] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.ownerId, ownerId))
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
  return assembleMenu(biz, cats, rows)
}

/** Yeni işletme + küçük bir başlangıç menüsü oluşturur (boş ekran olmasın). */
export async function createBusinessWithStarter(input: {
  ownerId: string
  name: string
  slug: string
  theme?: ThemeId
}): Promise<{ slug: string } | null> {
  if (!db) return null

  const [biz] = await db
    .insert(businesses)
    .values({
      ownerId: input.ownerId,
      slug: input.slug,
      name: input.name,
      taglineTr: '',
      taglineEn: '',
      logoText: input.name.trim().charAt(0).toLocaleUpperCase('tr') || 'A',
      theme: input.theme ?? 'gold',
      currencySymbol: '₺',
      langs: ['tr'],
      defaultLang: 'tr',
    })
    .returning({ id: businesses.id })

  const starters: {
    name: { tr: string; en: string }
    icon: string
    items: {
      name: { tr: string; en: string }
      desc: { tr: string; en: string }
      price: number
      tags: ItemTag[]
    }[]
  }[] = [
    {
      name: { tr: 'Başlangıçlar', en: 'Starters' },
      icon: 'soup',
      items: [
        {
          name: { tr: 'Örnek Ürün', en: 'Sample Item' },
          desc: {
            tr: 'Bu bir örnek üründür — düzenleyin ya da silin.',
            en: 'A sample item — edit or delete it.',
          },
          price: 120,
          tags: ['popüler'],
        },
      ],
    },
    {
      name: { tr: 'İçecekler', en: 'Drinks' },
      icon: 'coffee',
      items: [
        {
          name: { tr: 'Türk Kahvesi', en: 'Turkish Coffee' },
          desc: { tr: 'Geleneksel köpüklü Türk kahvesi.', en: 'Traditional Turkish coffee.' },
          price: 95,
          tags: [],
        },
        {
          name: { tr: 'Limonata', en: 'Lemonade' },
          desc: { tr: 'Taze sıkılmış limon ve nane.', en: 'Freshly squeezed lemon and mint.' },
          price: 110,
          tags: ['yeni'],
        },
      ],
    },
  ]

  let catOrder = 0
  for (const cat of starters) {
    const [c] = await db
      .insert(categories)
      .values({
        businessId: biz.id,
        nameTr: cat.name.tr,
        nameEn: cat.name.en,
        icon: cat.icon,
        sortOrder: catOrder++,
      })
      .returning({ id: categories.id })
    if (cat.items.length) {
      let io = 0
      await db.insert(items).values(
        cat.items.map((it) => ({
          categoryId: c.id,
          nameTr: it.name.tr,
          nameEn: it.name.en,
          descTr: it.desc.tr,
          descEn: it.desc.en,
          price: it.price,
          tags: it.tags,
          sortOrder: io++,
        })),
      )
    }
  }

  return { slug: input.slug }
}

/**
 * Menünün tamamını kaydeder (sahip doğrulamasıyla). slug ASLA değişmez —
 * QR kalıcılığı için. Kategori+ürünler değiştirilerek yeniden yazılır.
 */
export async function saveFullMenu(
  ownerId: string,
  menu: Menu,
): Promise<{ ok: boolean; error?: string }> {
  if (!db) return { ok: false, error: 'no-db' }

  const [biz] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.ownerId, ownerId))
    .limit(1)
  if (!biz) return { ok: false, error: 'not-found' }

  const b = menu.business
  await db
    .update(businesses)
    .set({
      name: b.name.trim() || biz.name,
      taglineTr: b.tagline.tr,
      taglineEn: b.tagline.en,
      logoText: b.logoText || biz.logoText,
      logoUrl: b.logoUrl ?? null,
      theme: b.theme,
      currencySymbol: b.currencySymbol || '₺',
      phone: b.phone ?? null,
      address: b.address ?? null,
      hours: b.hours ?? null,
      social: b.social ?? null,
      langs: b.langs.length ? b.langs : ['tr'],
      defaultLang: b.defaultLang,
    })
    .where(eq(businesses.id, biz.id))

  // Kategori + ürünleri yeniden yaz (id'leri JS tarafında üretiyoruz).
  await db.delete(categories).where(eq(categories.businessId, biz.id))

  if (menu.categories.length > 0) {
    const catRows = menu.categories.map((c, i) => ({
      id: crypto.randomUUID(),
      businessId: biz.id,
      nameTr: c.name.tr,
      nameEn: c.name.en,
      icon: c.icon,
      sortOrder: i,
    }))
    const idMap = new Map(menu.categories.map((c, i) => [c.id, catRows[i].id]))
    await db.insert(categories).values(catRows)

    const itemRows: (typeof items.$inferInsert)[] = []
    let order = 0
    for (const c of menu.categories) {
      const newCatId = idMap.get(c.id)
      if (!newCatId) continue
      for (const it of menu.items.filter((x) => x.categoryId === c.id)) {
        itemRows.push({
          id: crypto.randomUUID(),
          categoryId: newCatId,
          nameTr: it.name.tr,
          nameEn: it.name.en,
          descTr: it.desc.tr,
          descEn: it.desc.en,
          price: Math.max(0, Math.round(it.price) || 0),
          imageUrl: it.image ?? null,
          imageHint: it.imageHint ?? null,
          photo: it.photo ?? false,
          tags: it.tags ?? [],
          isSoldOut: it.soldOut ?? false,
          isFeatured: it.featured ?? false,
          sortOrder: order++,
        })
      }
    }
    if (itemRows.length > 0) await db.insert(items).values(itemRows)
  }

  return { ok: true }
}

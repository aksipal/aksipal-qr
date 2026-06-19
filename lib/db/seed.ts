/**
 * Demo veriyi (Mavra Kahve & Bistro) Neon veritabanına yükler.
 * Çalıştırma:  npm run db:seed
 * Idempotent — aynı slug'lı işletme varsa silip yeniden yazar.
 */
import { config } from 'dotenv'
config({ path: '.env.local' })
config({ path: '.env' })

import { drizzle } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import { eq } from 'drizzle-orm'
import * as schema from './schema'
import { mavraMenu } from '../data'

async function main() {
  const url = process.env.DATABASE_URL
  if (!url) {
    console.error(
      '\n✗ DATABASE_URL bulunamadı. .env.local içine Neon bağlantı adresini ekleyin.\n',
    )
    process.exit(1)
  }

  const db = drizzle(neon(url), { schema })
  const { business } = mavraMenu

  console.log('→ Seed başlıyor…')

  // 1) Demo sahip kullanıcı (Aşama 2'de gerçek Google kullanıcısı olacak).
  const [owner] = await db
    .insert(schema.users)
    .values({ email: 'demo@aksipal.com', name: 'Aksipal Demo' })
    .onConflictDoUpdate({
      target: schema.users.email,
      set: { name: 'Aksipal Demo' },
    })
    .returning({ id: schema.users.id })

  // 2) Aynı slug'lı işletmeyi temizle (cascade ile kategori+ürün silinir).
  await db.delete(schema.businesses).where(eq(schema.businesses.slug, business.slug))

  // 3) İşletme.
  const [biz] = await db
    .insert(schema.businesses)
    .values({
      ownerId: owner.id,
      slug: business.slug,
      name: business.name,
      taglineTr: business.tagline.tr,
      taglineEn: business.tagline.en,
      logoText: business.logoText,
      logoUrl: business.logoUrl ?? null,
      theme: business.theme,
      currencySymbol: business.currencySymbol,
      phone: business.phone ?? null,
      address: business.address ?? null,
      hours: business.hours ?? null,
      social: business.social ?? null,
      langs: business.langs,
      defaultLang: business.defaultLang,
    })
    .returning({ id: schema.businesses.id })

  // 4) Kategoriler — eski slug id → yeni uuid haritası.
  const catMap = new Map<string, string>()
  let catOrder = 0
  for (const cat of mavraMenu.categories) {
    const [row] = await db
      .insert(schema.categories)
      .values({
        businessId: biz.id,
        nameTr: cat.name.tr,
        nameEn: cat.name.en,
        icon: cat.icon,
        sortOrder: catOrder++,
      })
      .returning({ id: schema.categories.id })
    catMap.set(cat.id, row.id)
  }

  // 5) Ürünler (tek toplu insert).
  let itemOrder = 0
  const itemValues = mavraMenu.items.map((it) => ({
    categoryId: catMap.get(it.categoryId)!,
    nameTr: it.name.tr,
    nameEn: it.name.en,
    descTr: it.desc.tr,
    descEn: it.desc.en,
    price: it.price,
    imageUrl: it.image ?? null,
    imageHint: it.imageHint ?? null,
    photo: it.photo ?? false,
    tags: it.tags,
    isSoldOut: it.soldOut ?? false,
    isFeatured: it.featured ?? false,
    sortOrder: itemOrder++,
  }))
  await db.insert(schema.items).values(itemValues)

  console.log(
    `✓ Seed tamamlandı: "${business.name}" — ${mavraMenu.categories.length} kategori, ${mavraMenu.items.length} ürün yüklendi.`,
  )
  console.log(`  Menü: /m/${business.slug}\n`)
  process.exit(0)
}

main().catch((err) => {
  console.error('\n✗ Seed hatası:', err)
  process.exit(1)
})

import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  index,
} from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'
import type { Lang, ThemeId, ItemTag, BusinessHours } from '../types'

/* ===================================================================
   AKSIPAL QR MENÜ — VERİTABANI ŞEMASI (Drizzle + Neon Postgres)
   Aşama 2. slug benzersiz ve kalıcı — QR bu slug'a işaret eder, asla
   değişmez. Kullanıcı yalnızca kendi işletmesini düzenleyebilir.
   =================================================================== */

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  googleId: text('google_id').unique(),
  email: text('email').notNull().unique(),
  name: text('name'),
  image: text('image'),
  // E-posta/şifre ile kayıt olan kullanıcılar için bcrypt hash'i.
  // Google kullanıcılarında null kalır.
  passwordHash: text('password_hash'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const businesses = pgTable(
  'businesses',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    taglineTr: text('tagline_tr').default('').notNull(),
    taglineEn: text('tagline_en').default('').notNull(),
    logoText: text('logo_text').default('').notNull(),
    logoUrl: text('logo_url'),
    theme: text('theme').$type<ThemeId>().default('gold').notNull(),
    currencySymbol: text('currency_symbol').default('₺').notNull(),
    phone: text('phone'),
    address: jsonb('address').$type<Record<string, string>>(),
    hours: jsonb('hours').$type<BusinessHours[]>(),
    social: jsonb('social').$type<Record<string, string>>(),
    langs: text('langs').array().$type<Lang[]>().default(['tr']).notNull(),
    defaultLang: text('default_lang').$type<Lang>().default('tr').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => ({
    ownerIdx: index('businesses_owner_idx').on(t.ownerId),
  }),
)

export const categories = pgTable(
  'categories',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    nameTr: text('name_tr').notNull(),
    nameEn: text('name_en').default('').notNull(),
    icon: text('icon').default('utensils').notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => ({
    businessIdx: index('categories_business_idx').on(t.businessId),
  }),
)

export const items = pgTable(
  'items',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => categories.id, { onDelete: 'cascade' }),
    nameTr: text('name_tr').notNull(),
    nameEn: text('name_en').default('').notNull(),
    descTr: text('desc_tr').default('').notNull(),
    descEn: text('desc_en').default('').notNull(),
    /** TL cinsinden tam sayı fiyat (kuruşsuz). */
    price: integer('price').default(0).notNull(),
    imageUrl: text('image_url'),
    imageHint: text('image_hint'),
    photo: boolean('photo').default(false).notNull(),
    tags: text('tags').array().$type<ItemTag[]>().default([]).notNull(),
    isSoldOut: boolean('is_sold_out').default(false).notNull(),
    isFeatured: boolean('is_featured').default(false).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => ({
    categoryIdx: index('items_category_idx').on(t.categoryId),
  }),
)

/* ---- İlişkiler (Drizzle query API için) ---- */
export const usersRelations = relations(users, ({ many }) => ({
  businesses: many(businesses),
}))

export const businessesRelations = relations(businesses, ({ one, many }) => ({
  owner: one(users, { fields: [businesses.ownerId], references: [users.id] }),
  categories: many(categories),
}))

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  business: one(businesses, {
    fields: [categories.businessId],
    references: [businesses.id],
  }),
  items: many(items),
}))

export const itemsRelations = relations(items, ({ one }) => ({
  category: one(categories, {
    fields: [items.categoryId],
    references: [categories.id],
  }),
}))

export type DbUser = typeof users.$inferSelect
export type DbBusiness = typeof businesses.$inferSelect
export type DbCategory = typeof categories.$inferSelect
export type DbItem = typeof items.$inferSelect

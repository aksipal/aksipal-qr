import { drizzle } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import * as schema from './schema'

/**
 * Neon (serverless Postgres) bağlantısı.
 * DATABASE_URL tanımlı DEĞİLSE `db` null olur ve uygulama mock veriye düşer —
 * böylece sır eklenmeden de her şey çalışır (Aşama 1 demosu bozulmaz).
 */
const url = process.env.DATABASE_URL

export const isDbConfigured = Boolean(url)

export const db = url ? drizzle(neon(url), { schema }) : null

export type Database = NonNullable<typeof db>
export { schema }

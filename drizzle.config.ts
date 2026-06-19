import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'

// .env.local içindeki DATABASE_URL'i drizzle-kit komutları için yükle.
config({ path: '.env.local' })
config({ path: '.env' })

export default defineConfig({
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
  verbose: true,
  strict: false,
})

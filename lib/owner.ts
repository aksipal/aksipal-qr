import { isAuthConfigured } from '@/auth.config'
import { isDbConfigured } from '@/lib/db'
import { getUserIdByEmail } from '@/lib/db/queries'

/**
 * Mevcut menü sahibinin kullanıcı id'sini döndürür — TEK SEAM.
 * Bugün: Google oturumundaki kullanıcı. (Auth/DB yoksa null → demo modu.)
 * İleride başka bir kimlik modeli istenirse yalnızca burası değişir.
 */
export async function getOwnerId(): Promise<string | null> {
  if (!isDbConfigured || !isAuthConfigured) return null
  const { auth } = await import('@/auth')
  const session = await auth()
  const email = session?.user?.email
  if (!email) return null
  return getUserIdByEmail(email)
}

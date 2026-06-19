// Sağlayıcı sırları (master prompt adlandırması + Auth.js varsayılanı).
const googleId = process.env.GOOGLE_CLIENT_ID ?? process.env.AUTH_GOOGLE_ID
const googleSecret = process.env.GOOGLE_CLIENT_SECRET ?? process.env.AUTH_GOOGLE_SECRET

export const googleCreds = { id: googleId, secret: googleSecret }

/** Google girişi mevcut mu? */
export const hasGoogle = Boolean(googleId && googleSecret)

/** E-posta/şifre girişi için DB yeterli (şifreler orada saklanır). */
export const hasCredentials = Boolean(process.env.DATABASE_URL)

/** Herhangi bir giriş yolu var mı? (auth kapısı aktif mi) */
export const isAuthConfigured = hasGoogle || hasCredentials

/** Edge-güvenli temel ayar — sağlayıcılar auth.ts'te eklenir. */
export const baseAuthConfig = {
  trustHost: true,
  pages: { signIn: '/giris' },
  session: { strategy: 'jwt' as const },
}

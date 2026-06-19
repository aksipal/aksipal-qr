import type { NextAuthConfig } from 'next-auth'
import Google from 'next-auth/providers/google'

// Master prompt adlandırması: GOOGLE_CLIENT_ID/SECRET. Auth.js varsayılanı
// AUTH_GOOGLE_ID/SECRET de desteklenir.
const googleId = process.env.GOOGLE_CLIENT_ID ?? process.env.AUTH_GOOGLE_ID
const googleSecret = process.env.GOOGLE_CLIENT_SECRET ?? process.env.AUTH_GOOGLE_SECRET

/** Google sağlayıcısı için gerekli sırlar tanımlı mı? */
export const isAuthConfigured = Boolean(googleId && googleSecret)

/**
 * Edge-güvenli temel yapılandırma (DB importu yok) — middleware ve
 * tam auth bunu paylaşır. Sırlar yoksa sağlayıcı listesi boş kalır ve
 * uygulama "demo modu"nda açık çalışır.
 */
export const authConfig: NextAuthConfig = {
  trustHost: true,
  pages: { signIn: '/giris' },
  session: { strategy: 'jwt' },
  providers: isAuthConfigured
    ? [
        Google({
          clientId: googleId,
          clientSecret: googleSecret,
          allowDangerousEmailAccountLinking: true,
        }),
      ]
    : [],
}

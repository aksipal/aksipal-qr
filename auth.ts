import NextAuth from 'next-auth'
import type { Provider } from 'next-auth/providers'
import Google from 'next-auth/providers/google'
import Credentials from 'next-auth/providers/credentials'
import { baseAuthConfig, hasGoogle, hasCredentials, googleCreds } from './auth.config'
import { isDbConfigured } from '@/lib/db'

const providers: Provider[] = []

if (hasGoogle) {
  providers.push(
    Google({
      clientId: googleCreds.id,
      clientSecret: googleCreds.secret,
      allowDangerousEmailAccountLinking: true,
      // Her girişte hesap seçtir — kullanıcı başka Google hesabına geçebilsin.
      authorization: { params: { prompt: 'select_account' } },
    }),
  )
}

if (hasCredentials) {
  providers.push(
    Credentials({
      name: 'E-posta',
      credentials: { email: {}, password: {} },
      authorize: async (creds) => {
        const email = String(creds?.email ?? '').toLowerCase().trim()
        const password = String(creds?.password ?? '')
        if (!email || password.length < 6) return null
        const { getUserAuthByEmail } = await import('@/lib/db/queries')
        const u = await getUserAuthByEmail(email)
        if (!u?.passwordHash) return null
        const bcrypt = (await import('bcryptjs')).default
        const ok = await bcrypt.compare(password, u.passwordHash)
        if (!ok) return null
        return { id: u.id, email, name: u.name ?? null }
      },
    }),
  )
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...baseAuthConfig,
  providers,
  callbacks: {
    // Yalnızca Google girişinde kullanıcıyı users tablosuna yaz.
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google' && isDbConfigured && user.email) {
        try {
          const { upsertUser } = await import('@/lib/db/queries')
          await upsertUser({
            email: user.email,
            name: user.name ?? null,
            image: user.image ?? null,
            googleId:
              account.providerAccountId ??
              (profile as { sub?: string } | undefined)?.sub ??
              null,
          })
        } catch (err) {
          console.error('Kullanıcı kaydı başarısız:', err)
        }
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        if (user.email) token.email = user.email
        if (user.name) token.name = user.name
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        if (token.email) session.user.email = token.email as string
        if (token.name) session.user.name = token.name as string
      }
      return session
    },
  },
})

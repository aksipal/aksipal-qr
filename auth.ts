import NextAuth from 'next-auth'
import { authConfig } from './auth.config'
import { isDbConfigured } from '@/lib/db'

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  callbacks: {
    // İlk Google girişinde kullanıcıyı users tablosuna yaz (DB varsa).
    async signIn({ user, account, profile }) {
      if (isDbConfigured && user.email) {
        try {
          const { upsertUser } = await import('@/lib/db/queries')
          await upsertUser({
            email: user.email,
            name: user.name ?? null,
            image: user.image ?? null,
            googleId:
              account?.providerAccountId ??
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
      if (user?.email) token.email = user.email
      return token
    },
    async session({ session, token }) {
      if (session.user && token.email) {
        session.user.email = token.email as string
      }
      return session
    },
  },
})

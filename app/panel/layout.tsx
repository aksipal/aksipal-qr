import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { LogOut, User } from 'lucide-react'
import { auth } from '@/auth'
import { isAuthConfigured } from '@/auth.config'
import { doSignOut } from '@/lib/auth-actions'

// Yönetim paneli arama motorlarına kapalı (noindex).
export const metadata: Metadata = {
  title: 'Yönetim Paneli',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
}

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Google girişi yapılandırılmışsa panel oturum gerektirir.
  // Yapılandırılmamışsa (demo modu) panel herkese açık kalır.
  let userEmail: string | null = null
  if (isAuthConfigured) {
    const session = await auth()
    if (!session?.user) redirect('/giris')
    userEmail = session.user.email ?? null
  }

  return (
    <>
      {userEmail && (
        <div className="glass sticky top-0 z-50 border-b border-border/70">
          <div className="mx-auto flex h-11 max-w-panel items-center justify-between px-5 text-[12.5px] sm:px-8">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <User className="h-3.5 w-3.5" />
              {userEmail}
            </span>
            <form action={doSignOut}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-muted transition-colors hover:text-ink"
              >
                <LogOut className="h-3.5 w-3.5" />
                Çıkış
              </button>
            </form>
          </div>
        </div>
      )}
      {children}
    </>
  )
}

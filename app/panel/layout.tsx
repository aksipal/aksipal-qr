import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { isAuthConfigured } from '@/auth.config'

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
  // Giriş yapılandırılmışsa panel oturum gerektirir; değilse demo modu açık.
  if (isAuthConfigured) {
    const session = await auth()
    if (!session?.user) redirect('/giris')
  }
  return <>{children}</>
}

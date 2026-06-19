import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { auth } from '@/auth'
import { isAuthConfigured, hasGoogle } from '@/auth.config'
import { BrandMark } from '@/components/ui/BrandMark'
import { MeshBackground } from '@/components/layout/MeshBackground'
import { SignInForm } from '@/components/auth/SignInForm'

export const metadata: Metadata = {
  title: 'Giriş Yap',
  description: 'Aksipal QR Menü paneline giriş yapın veya hesap oluşturun.',
  robots: { index: false, follow: false },
}

export default async function GirisPage() {
  if (isAuthConfigured) {
    const session = await auth()
    if (session?.user) redirect('/panel')
  }

  return (
    <main
      id="icerik"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 py-12"
    >
      <MeshBackground />

      <Link
        href="/qr"
        className="absolute left-5 top-5 inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Ana sayfa
      </Link>

      <div className="w-full max-w-sm">
        <div className="flex justify-center">
          <BrandMark href="/qr" />
        </div>

        <div className="surface-card mt-8 rounded-xl p-7 sm:p-8">
          {isAuthConfigured ? (
            <SignInForm hasGoogle={hasGoogle} />
          ) : (
            <div className="text-center">
              <h1 className="font-display text-[24px] font-medium text-ink">
                Giriş yakında
              </h1>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Giriş henüz yapılandırılmadı. Kurulum tamamlanınca burada giriş
                yapabileceksin.
              </p>
              <Link
                href="/qr"
                className="mt-5 inline-flex h-11 items-center justify-center rounded-sm btn-gold px-5 text-[14px] font-medium shadow-rim"
              >
                Ana sayfaya dön
              </Link>
            </div>
          )}
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-[11.5px] text-muted/70">
          <ShieldCheck className="h-3.5 w-3.5 text-success" />
          Verilerin KVKK kapsamında korunur.
        </p>

        <p className="mt-3 text-center text-[12px] leading-relaxed text-muted/70">
          Devam ederek{' '}
          <Link href="/kullanim-kosullari" className="text-muted hover:text-ink">
            Kullanım Koşulları
          </Link>{' '}
          ve{' '}
          <Link href="/gizlilik-politikasi" className="text-muted hover:text-ink">
            KVKK Aydınlatma Metni
          </Link>
          ’ni kabul etmiş olursun.
        </p>
      </div>
    </main>
  )
}

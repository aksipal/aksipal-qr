import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react'
import { auth } from '@/auth'
import { isAuthConfigured } from '@/auth.config'
import { googleSignIn } from '@/lib/auth-actions'
import { BrandMark } from '@/components/ui/BrandMark'
import { MeshBackground } from '@/components/layout/MeshBackground'

export const metadata: Metadata = {
  title: 'Giriş Yap',
  description: 'Aksipal QR Menü paneline Google ile giriş yapın.',
  robots: { index: false, follow: false },
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.5h-1.9V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 8.2 29.3 6 24 6 14.1 6 6 14.1 6 24s8.1 18 18 18 18-8.1 18-18c0-1.2-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M8.3 14.7l6.6 4.8C16.6 15.8 19.9 14 24 14c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 8.2 29.3 6 24 6 16.3 6 9.7 10.3 8.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 42c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.1 33.1 26.7 34 24 34c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 37.6 16.2 42 24 42z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C41.4 36.2 44 30.7 44 24c0-1.2-.1-2.3-.4-3.5z"
      />
    </svg>
  )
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

        <div className="surface-card mt-8 rounded-xl p-7 text-center sm:p-8">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/12 text-accent ring-1 ring-inset ring-accent/20">
            <Sparkles className="h-5 w-5" />
          </span>
          <h1 className="mt-4 font-display text-[26px] font-medium tracking-[-0.015em] text-ink">
            Menünü oluştur
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Google ile tek tıkla giriş yap, 2 dakikada menün hazır olsun.
          </p>

          {isAuthConfigured ? (
            <form action={googleSignIn} className="mt-6">
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-sm border border-border bg-surface-2 px-5 text-[15px] font-medium text-ink transition-all duration-200 hover:border-border-strong hover:bg-surface-3 active:scale-[0.98]"
              >
                <GoogleIcon />
                Google ile devam et
              </button>
            </form>
          ) : (
            <div className="mt-6 rounded-md border border-border bg-surface-2/60 p-4 text-left">
              <p className="text-[13px] leading-relaxed text-muted">
                <strong className="text-ink">Demo modu:</strong> Google girişi henüz
                yapılandırılmadı. Sırlar eklenince bu ekran otomatik aktifleşir.
                Şimdilik paneli demo olarak inceleyebilirsin.
              </p>
              <Link
                href="/panel"
                className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-sm btn-gold px-5 text-[14px] font-medium shadow-rim"
              >
                Demo panele git
              </Link>
            </div>
          )}

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11.5px] text-muted/70">
            <ShieldCheck className="h-3.5 w-3.5 text-success" />
            Verilerin KVKK kapsamında korunur.
          </p>
        </div>

        <p className="mt-5 text-center text-[12px] leading-relaxed text-muted/70">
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

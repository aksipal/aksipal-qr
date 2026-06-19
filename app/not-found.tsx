import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { MeshBackground } from '@/components/layout/MeshBackground'

export default function NotFound() {
  return (
    <main
      id="icerik"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <MeshBackground />
      <span className="font-display text-[72px] font-medium leading-none text-accent/80">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl font-medium text-ink">Sayfa bulunamadı</h1>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted">
        Aradığınız sayfa ya da menü taşınmış, kaldırılmış veya hiç var olmamış olabilir.
        Bir QR kod okuttuysanız lütfen tekrar deneyin.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button href="/qr">Ana sayfaya dön</Button>
        <Button href="/m/mavra" variant="secondary">
          Örnek menüyü gör
        </Button>
      </div>
      <Link
        href="/panel"
        className="mt-8 text-[12.5px] text-muted underline-offset-2 hover:text-ink hover:underline"
      >
        Yönetim paneli
      </Link>
    </main>
  )
}

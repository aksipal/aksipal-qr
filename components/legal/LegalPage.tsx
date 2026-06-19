import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { LandingNav } from '@/components/landing/LandingNav'
import { Footer } from '@/components/layout/Footer'
import { MeshBackground } from '@/components/layout/MeshBackground'

export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string
  updated: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <>
      <MeshBackground />
      <LandingNav />
      <main id="icerik" className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
        <Link
          href="/qr"
          className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Ana sayfa
        </Link>

        <h1 className="mt-6 font-display text-[34px] font-medium leading-tight tracking-[-0.015em] text-ink sm:text-[42px]">
          {title}
        </h1>
        <p className="mt-2 text-[12.5px] text-muted">Son güncelleme: {updated}</p>
        {intro && (
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{intro}</p>
        )}

        <div className="prose-legal mt-8">{children}</div>

        <div className="mt-12 rounded-lg border border-accent/20 bg-accent/[0.04] p-5 text-[13px] text-muted">
          <strong className="text-ink">Not:</strong> Bu metinler genel bilgilendirme
          amaçlıdır ve örnek/şablon niteliğindedir. Köşeli parantez içindeki bilgileri
          ([…]) kendi işletme bilgilerinizle doldurun. Yayına almadan önce — özellikle
          yurt dışı veri aktarımı, VERBİS yükümlülüğü ve saklama süreleri için — bir
          hukuk danışmanından onay almanız önerilir.
        </div>
      </main>
      <Footer />
    </>
  )
}

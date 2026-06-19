import { LogIn, PencilRuler, QrCode } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const steps: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: LogIn,
    title: 'Google ile giriş yap',
    desc: 'Tek tıkla giriş. Form doldurmak, kart bilgisi girmek yok. 30 saniyede içeridesin.',
  },
  {
    icon: PencilRuler,
    title: 'Menünü oluştur',
    desc: 'Kategorileri ve ürünleri ekle, fiyatları yaz, temanı seç. Yan tarafta canlı önizleme anında güncellenir.',
  },
  {
    icon: QrCode,
    title: 'QR’ını bas & kullan',
    desc: 'Kalıcı QR kodunu PNG/SVG indir, masalara koy. İçeriği güncelle, QR aynı kalır.',
  },
]

export function HowItWorks() {
  return (
    <section id="nasil" className="mx-auto max-w-content px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="3 adımda"
        title="Menün 2 dakikada hazır"
        subtitle="Teknik bilgi gerekmez. Kurulum, sunucu, kart bilgisi yok."
      />
      <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Bağlayıcı çizgi */}
        <div
          aria-hidden
          className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border-strong to-transparent md:block"
        />
        {steps.map((s, i) => (
          <Reveal as="div" key={s.title} delay={i * 0.08} className="relative text-center">
            <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-accent/30 bg-bg text-accent shadow-rim">
              <s.icon className="h-6 w-6" />
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent font-mono text-[12px] font-bold text-on-accent">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 font-display text-[20px] font-medium text-ink">
              {s.title}
            </h3>
            <p className="mx-auto mt-2 max-w-xs text-[14px] leading-relaxed text-muted">
              {s.desc}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

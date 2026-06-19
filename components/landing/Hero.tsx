import { ArrowRight, Check, QrCode } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from './Reveal'
import { PhonePreview } from './PhonePreview'

const promises = [
  'Sınırsız ürün & kategori',
  'Sınırsız dil',
  'Kalıcı QR — bir kez bas',
  '%100 ücretsiz',
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24 lg:pt-20">
        {/* Sol: metin */}
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-[12.5px] font-medium text-accent">
              <QrCode className="h-3.5 w-3.5" />
              Türkiye'nin ücretsiz QR menü platformu
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 font-display text-[40px] font-medium leading-[1.04] tracking-[-0.02em] text-ink [text-wrap:balance] sm:text-[56px] lg:text-[64px]">
              Ücretsiz QR menü.
              <br />
              <span className="italic text-accent">Bir kez bas,</span> yıllarca kullan.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-muted lg:mx-0 lg:text-[17px]">
              Google ile giriş yap, menünü dakikalar içinde oluştur, sana özel kalıcı
              QR kodunu al. Yeniden baskı yok, abonelik yok, limit yok — sadece
              premium bir menü.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start">
              <Button href="/panel" size="lg" className="w-full sm:w-auto">
                Ücretsiz menünü oluştur
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/m/mavra" variant="secondary" size="lg" className="w-full sm:w-auto">
                Canlı örneği gör
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-2.5 lg:mx-0">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[13.5px] text-ink/80">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Sağ: telefon önizleme */}
        <Reveal delay={0.1} className="relative flex justify-center lg:justify-end">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgb(var(--accent) / 0.18), transparent 65%)',
            }}
          />
          <div className="relative">
            <PhonePreview />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

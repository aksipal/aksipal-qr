import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from './Reveal'

export function FinalCta() {
  return (
    <section className="mx-auto max-w-content px-5 pb-24 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-xl border border-accent/20 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden className="mesh-bg absolute inset-0 opacity-90" />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 80% at 50% 0%, rgb(var(--accent) / 0.12), transparent 60%)',
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-[32px] font-medium leading-[1.1] tracking-[-0.015em] text-ink [text-wrap:balance] sm:text-[44px]">
              Menün dünyanın en iyi QR menü aracını hak ediyor
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">
              Ücretsiz başla, dakikalar içinde yayınla. Kart yok, abonelik yok, limit
              yok.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/giris" size="lg" className="w-full sm:w-auto">
                Google ile ücretsiz başla
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/m/mavra" variant="secondary" size="lg" className="w-full sm:w-auto">
                Önce örneği gör
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

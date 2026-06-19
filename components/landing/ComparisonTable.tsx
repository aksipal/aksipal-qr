import { Check, X } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { cn } from '@/lib/cn'

const rows: { label: string; aksipal: string; rivals: string }[] = [
  { label: 'Ürün sayısı', aksipal: 'Sınırsız', rivals: '8 ürün limiti' },
  { label: 'Kategori', aksipal: 'Sınırsız', rivals: '3 kategori' },
  { label: 'Dil desteği', aksipal: 'Sınırsız dil', rivals: '1–2 dil' },
  { label: 'Kullanım süresi', aksipal: 'Süresiz', rivals: '30 gün deneme' },
  { label: 'QR yeniden baskı', aksipal: 'Asla gerekmez', rivals: 'Plan değişince gerekir' },
  { label: 'Görsel kalite', aksipal: 'Premium tasarım', rivals: 'Jenerik şablon' },
  { label: 'Aylık ücret', aksipal: '₺0', rivals: '₺199 – ₺499' },
]

export function ComparisonTable() {
  return (
    <section
      id="karsilastirma"
      className="mx-auto max-w-content px-5 py-20 sm:px-8 lg:py-28"
    >
      <SectionHeading
        eyebrow="Karşılaştırma"
        title="Onların ücretlisi, bizim ücretsizimiz"
        subtitle="Piyasadaki ücretli sistemler genellikle ücretsiz planı kısıtlar. Biz tüm limitleri kaldırdık."
      />

      <Reveal className="mt-12">
        <div className="surface-card overflow-hidden rounded-xl">
          {/* Başlık satırı */}
          <div className="grid grid-cols-[1.2fr_1fr_1fr] items-center border-b border-border bg-surface-2/50">
            <div className="px-4 py-4 text-[12px] font-semibold uppercase tracking-label text-muted sm:px-6">
              Özellik
            </div>
            <div className="relative px-4 py-4 text-center sm:px-6">
              <span className="font-display text-[16px] font-medium text-accent">
                Aksipal
              </span>
              <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent/60" />
            </div>
            <div className="px-4 py-4 text-center text-[14px] text-muted sm:px-6">
              Ücretli rakipler
            </div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.label}
              className={cn(
                'grid grid-cols-[1.2fr_1fr_1fr] items-center text-[13.5px] sm:text-[14.5px]',
                i !== rows.length - 1 && 'border-b border-border/60',
              )}
            >
              <div className="px-4 py-4 font-medium text-ink sm:px-6">{row.label}</div>
              <div className="bg-accent/[0.04] px-4 py-4 text-center sm:px-6">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Check className="h-4 w-4 shrink-0 text-success" strokeWidth={2.5} />
                  {row.aksipal}
                </span>
              </div>
              <div className="px-4 py-4 text-center text-muted sm:px-6">
                <span className="inline-flex items-center gap-1.5">
                  <X className="h-4 w-4 shrink-0 text-accent-2/70" strokeWidth={2.5} />
                  {row.rivals}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-5 text-center text-[13px] text-muted/80">
          Karşılığında istediğimiz tek şey: menünün altında ince bir “Aksipal ile
          hazırlandı” imzası.
        </p>
      </Reveal>
    </section>
  )
}

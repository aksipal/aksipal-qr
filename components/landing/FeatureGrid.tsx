import {
  Infinity as InfinityIcon,
  QrCode,
  RefreshCw,
  Languages,
  Palette,
  Gauge,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const features: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: InfinityIcon,
    title: 'Sınırsız her şey',
    desc: 'Ürün, kategori, dil… hepsi sınırsız. Ücretli rakiplerin paywall arkasına sakladığı her şey ücretsiz.',
  },
  {
    icon: QrCode,
    title: 'Kalıcı QR kod',
    desc: 'QR bir kez basılır, yıllarca asla değişmez. İçeriği panelden güncellersin, kod aynı kalır.',
  },
  {
    icon: RefreshCw,
    title: 'Anında güncelle',
    desc: 'Fiyat değişti, ürün tükendi mi? Panelden tek tıkla güncelle, menü o an yenilenir.',
  },
  {
    icon: Languages,
    title: 'Çoklu dil',
    desc: 'TR + EN ve dilediğin kadar dil. Müşterin menüyü kendi dilinde okur, dil değiştirici hazır.',
  },
  {
    icon: Palette,
    title: 'Markana özel tema',
    desc: 'Altından zeytin yeşiline, sektörüne uygun tema renkleri. Menün senin markan gibi görünür.',
  },
  {
    icon: Gauge,
    title: 'Hız & SEO',
    desc: 'Mobil öncelikli, ışık hızında açılan, Google\'da bulunabilir sayfalar. Teknik her şey halledildi.',
  },
]

export function FeatureGrid() {
  return (
    <section id="ozellikler" className="mx-auto max-w-content px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Neden Aksipal"
        title="Ücretli görünen, ücretsiz olan menü"
        subtitle="Müşterilerinizde 'bunun ücretli olması lazım' hissi yaratan premium kalite — kuruş ödemeden."
      />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal as="div" key={f.title} delay={(i % 3) * 0.05}>
            <article className="surface-card group h-full rounded-lg p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/12 text-accent ring-1 ring-inset ring-accent/20 transition-colors group-hover:bg-accent/16">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-[19px] font-medium text-ink">
                {f.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

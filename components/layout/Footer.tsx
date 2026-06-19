import Link from 'next/link'
import { Instagram, Mail } from 'lucide-react'
import { BrandGlyph } from '@/components/ui/BrandMark'
import { siteConfig } from '@/lib/site'
import { CookieSettingsButton } from './CookieSettingsButton'

const productLinks = [
  { href: '/qr', label: 'Ana Sayfa' },
  { href: '/m/mavra', label: 'Canlı Örnek Menü' },
  { href: '/panel', label: 'Yönetim Paneli' },
]

const legalLinks = [
  { href: '/gizlilik-politikasi', label: 'Gizlilik & KVKK Aydınlatma' },
  { href: '/cerez-politikasi', label: 'Çerez Politikası' },
  { href: '/kullanim-kosullari', label: 'Kullanım Koşulları' },
]

export function Footer() {
  const year = 2026
  return (
    <footer className="relative z-10 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-content px-5 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marka */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <BrandGlyph />
              <span className="font-display text-lg font-medium text-ink">
                Aksipal <span className="text-accent">Menü</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-muted">
              Restoran ve kafeler için ücretsiz, sınırsız ve kalıcı QR menü. Bir kez
              bas, yıllarca kullan.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                aria-label="E-posta"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-muted transition-colors hover:border-border-strong hover:text-ink"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/aksipal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-muted transition-colors hover:border-border-strong hover:text-ink"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Ürün */}
          <FooterCol title="Ürün">
            {productLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          {/* Yasal */}
          <FooterCol title="Yasal">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </FooterCol>

          {/* İletişim */}
          <FooterCol title="İletişim">
            <li>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-muted transition-colors hover:text-ink"
              >
                {siteConfig.contactEmail}
              </a>
            </li>
            <li className="text-muted">Veri Sorumlusu: Aksipal</li>
          </FooterCol>
        </div>

        {/* Alt şerit: telif + Tasarım: Aksipal (sağda) */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-[12.5px] text-muted sm:flex-row">
          <span>
            © {year} Aksipal · Tüm hakları saklıdır.
          </span>
          <a
            href={siteConfig.brand.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            Tasarım:
            <span className="font-medium text-ink/90 group-hover:text-accent">
              Aksipal
            </span>
            <span className="text-muted/70">· aksipal.com</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold uppercase tracking-label text-muted/80">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-[13.5px]">{children}</ul>
    </div>
  )
}

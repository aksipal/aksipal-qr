import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'

const navLinks = [
  { href: '#ozellikler', label: 'Özellikler' },
  { href: '#karsilastirma', label: 'Karşılaştırma' },
  { href: '#nasil', label: 'Nasıl çalışır' },
  { href: '#sss', label: 'SSS' },
]

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[14px] text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button href="/m/mavra" variant="ghost" size="sm" className="hidden sm:inline-flex">
              Canlı örnek
            </Button>
            <Button href="/panel" size="sm">
              Ücretsiz başla
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

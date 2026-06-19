import Link from 'next/link'
import type { Lang } from '@/lib/types'
import { menuStrings } from '@/lib/i18n'
import { siteConfig } from '@/lib/site'
import { BrandGlyph } from '@/components/ui/BrandMark'
import { CookieSettingsButton } from '@/components/layout/CookieSettingsButton'

export function MenuFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="relative z-10 mt-12 border-t border-border px-5 pb-10 pt-7 text-center sm:px-6">
      {/* Gizli ücretimiz: ince "Aksipal ile hazırlandı" imzası */}
      <a
        href={siteConfig.brand.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3.5 py-1.5 text-[12px] text-muted transition-colors hover:text-ink"
      >
        <BrandGlyph className="h-4 w-4" />
        <span>
          {menuStrings.poweredBy[lang]} ·{' '}
          <span className="font-medium text-ink/90 group-hover:text-accent">
            Aksipal
          </span>
        </span>
      </a>

      <nav className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11.5px] text-muted">
        <Link href="/gizlilik-politikasi" className="transition-colors hover:text-ink">
          Gizlilik &amp; KVKK
        </Link>
        <span aria-hidden className="text-border-strong">
          ·
        </span>
        <Link href="/cerez-politikasi" className="transition-colors hover:text-ink">
          Çerez Politikası
        </Link>
        <span aria-hidden className="text-border-strong">
          ·
        </span>
        <CookieSettingsButton />
      </nav>

      <p className="mt-4 text-[11px] text-muted/60">
        © 2026 · Tasarım{' '}
        <a
          href={siteConfig.brand.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted hover:text-accent"
        >
          Aksipal
        </a>
      </p>
    </footer>
  )
}

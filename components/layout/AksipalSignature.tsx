'use client'

import { usePathname } from 'next/navigation'
import { siteConfig } from '@/lib/site'
import { BrandGlyph } from '@/components/ui/BrandMark'

/**
 * Sağ altta sabit "Tasarım: Aksipal" imzası → aksipal.com.
 * Menü (/m/...) sayfalarında gizlenir; orada alt çubuk + footer imzası var.
 */
export function AksipalSignature() {
  const pathname = usePathname()
  if (pathname?.startsWith('/m/')) return null

  return (
    <a
      href={siteConfig.brand.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tasarım: Aksipal — aksipal.com"
      className="glass group fixed bottom-4 right-4 z-[80] hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 text-[12px] text-muted shadow-pop transition-colors duration-200 hover:text-ink sm:inline-flex"
    >
      <BrandGlyph className="h-4 w-4" />
      <span>
        Tasarım: <span className="font-medium text-ink/90 group-hover:text-accent">Aksipal</span>
      </span>
    </a>
  )
}

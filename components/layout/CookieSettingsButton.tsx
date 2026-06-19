'use client'

import { openConsentSettings } from '@/lib/consent'
import { cn } from '@/lib/cn'

/** Footer'da "Çerez Ayarları" — rıza panelini yeniden açar (KVKK: geri alma kolaylığı). */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={cn('text-muted transition-colors hover:text-ink', className)}
    >
      Çerez Ayarları
    </button>
  )
}

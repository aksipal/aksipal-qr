'use client'

import { Check } from 'lucide-react'
import type { ThemeId } from '@/lib/types'
import { themes } from '@/lib/themes'
import { cn } from '@/lib/cn'

export function ThemeTab({
  active,
  onChange,
}: {
  active: ThemeId
  onChange: (id: ThemeId) => void
}) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-[18px] font-medium text-ink">Tema rengi</h3>
        <p className="mt-1 text-[13.5px] text-muted">
          Markana ve sektörüne uygun bir vurgu rengi seç. Önizleme anında güncellenir.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {themes.map((theme) => {
          const isActive = theme.id === active
          return (
            <button
              key={theme.id}
              onClick={() => onChange(theme.id)}
              className={cn(
                'group relative overflow-hidden rounded-lg border p-4 text-left transition-all',
                isActive
                  ? 'border-accent/50 bg-accent/[0.06] shadow-glow'
                  : 'border-border bg-surface-2 hover:border-border-strong',
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-8 w-8 rounded-full ring-2 ring-inset ring-ink/10"
                  style={{ backgroundColor: theme.swatch }}
                />
                {isActive && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-on-accent">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </div>
              <p className="mt-3 text-[14px] font-medium text-ink">{theme.label.tr}</p>
              <p className="mt-0.5 text-[11.5px] text-muted">{theme.hint.tr}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

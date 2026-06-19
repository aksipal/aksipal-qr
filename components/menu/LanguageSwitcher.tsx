'use client'

import { motion } from 'framer-motion'
import type { Lang } from '@/lib/types'
import { langShort } from '@/lib/format'
import { cn } from '@/lib/cn'

export function LanguageSwitcher({
  langs,
  active,
  onChange,
}: {
  langs: Lang[]
  active: Lang
  onChange: (lang: Lang) => void
}) {
  if (langs.length < 2) return null

  return (
    <div
      role="group"
      aria-label="Dil seçimi"
      className="relative flex items-center rounded-full border border-border bg-surface-2/80 p-0.5"
    >
      {langs.map((lang) => {
        const isActive = lang === active
        return (
          <button
            key={lang}
            onClick={() => onChange(lang)}
            aria-pressed={isActive}
            className={cn(
              'relative z-10 rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors duration-200',
              isActive ? 'text-on-accent' : 'text-muted hover:text-ink',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 -z-10 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            {langShort(lang)}
          </button>
        )
      })}
    </div>
  )
}

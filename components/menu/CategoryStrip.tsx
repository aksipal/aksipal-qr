'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Lang, MenuCategory } from '@/lib/types'
import { t } from '@/lib/i18n'
import { getCategoryIcon } from '@/lib/icons'
import { cn } from '@/lib/cn'

/** Yapışkan scroll-spy kategori şeridi — kayan altın pill imza öğesi. */
export function CategoryStrip({
  categories,
  activeId,
  onSelect,
  lang,
}: {
  categories: MenuCategory[]
  activeId: string
  onSelect: (id: string) => void
  lang: Lang
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Aktif chip her zaman görünür kalsın (yatay şeridi kaydır).
  useEffect(() => {
    const chip = chipRefs.current[activeId]
    const scroller = scrollerRef.current
    if (chip && scroller) {
      const chipLeft = chip.offsetLeft
      const chipRight = chipLeft + chip.offsetWidth
      const viewLeft = scroller.scrollLeft
      const viewRight = viewLeft + scroller.clientWidth
      if (chipLeft < viewLeft + 16) {
        scroller.scrollTo({ left: chipLeft - 16, behavior: 'smooth' })
      } else if (chipRight > viewRight - 16) {
        scroller.scrollTo({ left: chipRight - scroller.clientWidth + 16, behavior: 'smooth' })
      }
    }
  }, [activeId])

  return (
    <div
      ref={scrollerRef}
      className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-2.5 sm:-mx-6 sm:px-6"
    >
      {categories.map((cat) => {
        const Icon = getCategoryIcon(cat.icon)
        const isActive = cat.id === activeId
        return (
          <button
            key={cat.id}
            ref={(el) => {
              chipRefs.current[cat.id] = el
            }}
            onClick={() => onSelect(cat.id)}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200',
              isActive ? 'text-on-accent' : 'text-muted hover:text-ink',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="active-category-pill"
                className="absolute inset-0 -z-10 rounded-full bg-accent shadow-glow"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <Icon className="h-3.5 w-3.5" strokeWidth={2} />
            {t(cat.name, lang)}
          </button>
        )
      })}
    </div>
  )
}

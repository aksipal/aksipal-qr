'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { Lang, MenuCategory, MenuItem } from '@/lib/types'
import { t } from '@/lib/i18n'
import { getCategoryIcon } from '@/lib/icons'
import { listStagger, listItem, reduceVariants } from '@/lib/motion'
import { MenuItemRow } from './MenuItemRow'

export function MenuCategorySection({
  category,
  items,
  lang,
  currencySymbol,
  registerRef,
}: {
  category: MenuCategory
  items: MenuItem[]
  lang: Lang
  currencySymbol: string
  registerRef: (id: string, el: HTMLElement | null) => void
}) {
  const reduce = useReducedMotion() ?? false
  const Icon = getCategoryIcon(category.icon)
  const stagger = reduceVariants(listStagger, reduce)
  const child = reduceVariants(listItem, reduce)

  if (items.length === 0) return null

  return (
    <section
      id={`kategori-${category.id}`}
      ref={(el) => registerRef(category.id, el)}
      className="scroll-mt-[120px]"
      aria-labelledby={`baslik-${category.id}`}
    >
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/12 text-accent ring-1 ring-inset ring-accent/20">
          <Icon className="h-[15px] w-[15px]" strokeWidth={2} />
        </span>
        <h2
          id={`baslik-${category.id}`}
          className="font-display text-[22px] font-medium tracking-[-0.01em] text-ink"
        >
          {t(category.name, lang)}
        </h2>
        <span className="ml-auto text-[12px] tabular text-muted/70">
          {items.length}
        </span>
      </div>

      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-12% 0px -8% 0px' }}
        className="surface-card divide-y divide-border/70 rounded-md px-4 sm:px-5"
      >
        {items.map((item) => (
          <motion.li key={item.id} variants={child}>
            <MenuItemRow
              item={item}
              lang={lang}
              iconKey={category.icon}
              currencySymbol={currencySymbol}
            />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}

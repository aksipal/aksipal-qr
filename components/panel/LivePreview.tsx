'use client'

import { Smartphone } from 'lucide-react'
import type { Lang, Menu } from '@/lib/types'
import { t, menuStrings } from '@/lib/i18n'
import { formatPrice } from '@/lib/format'
import { groupByCategory } from '@/lib/data'
import { themeClass } from '@/lib/themes'
import { getCategoryIcon } from '@/lib/icons'
import { Monogram } from '@/components/ui/Monogram'
import { Tag } from '@/components/ui/Tag'

export function LivePreview({ menu, lang }: { menu: Menu; lang: Lang }) {
  const { business } = menu
  const grouped = groupByCategory(menu).filter((g) => g.items.length > 0)

  return (
    <div className={themeClass(business.theme)}>
      <div className="mx-auto w-[280px] select-none">
        <div className="mb-3 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-label text-muted">
          <Smartphone className="h-3.5 w-3.5" />
          Canlı önizleme
        </div>
        <div className="relative rounded-[40px] border border-border-strong bg-[#080706] p-2.5 shadow-pop">
          <div className="absolute left-1/2 top-2.5 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-[#080706]" />
          <div className="relative h-[560px] overflow-hidden rounded-[32px] bg-bg">
            <div className="mesh-bg absolute inset-0 opacity-90" />
            <div className="no-scrollbar relative h-full overflow-y-auto px-3.5 pt-8">
              {/* Hero */}
              <div className="flex flex-col items-center pb-3 text-center">
                <Monogram text={business.logoText || '•'} logoUrl={business.logoUrl} size={44} />
                <h3 className="mt-2 font-display text-[17px] font-medium leading-tight text-ink">
                  {business.name || 'İşletme Adı'}
                </h3>
                <p className="mt-1 text-[10px] leading-snug text-muted">
                  {t(business.tagline, lang)}
                </p>
              </div>

              {/* Kategoriler */}
              <div className="space-y-4 pb-10">
                {grouped.map(({ category, items }) => {
                  const Icon = getCategoryIcon(category.icon)
                  return (
                    <div key={category.id}>
                      <div className="mb-1.5 flex items-center gap-1.5">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent/12 text-accent">
                          <Icon className="h-2.5 w-2.5" />
                        </span>
                        <span className="font-display text-[12.5px] font-medium text-ink">
                          {t(category.name, lang)}
                        </span>
                      </div>
                      <div className="surface-card divide-y divide-border/70 rounded-lg px-2.5">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className={item.soldOut ? 'py-2 opacity-55' : 'py-2'}
                          >
                            <div className="flex items-end">
                              <span className="font-display text-[11.5px] font-medium text-ink">
                                {t(item.name, lang)}
                              </span>
                              <span className="price-leader !mb-1" />
                              <span className="font-mono text-[10.5px] font-medium text-ink">
                                {formatPrice(item.price, business.currencySymbol)}
                              </span>
                            </div>
                            {t(item.desc, lang) && (
                              <p className="clamp-2 mt-0.5 text-[9.5px] leading-snug text-muted">
                                {t(item.desc, lang)}
                              </p>
                            )}
                            {(item.tags.length > 0 || item.soldOut) && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.soldOut && (
                                  <span className="rounded-xs bg-soldout/15 px-1.5 py-px text-[8px] font-semibold uppercase tracking-wide text-soldout">
                                    {menuStrings.soldOut[lang]}
                                  </span>
                                )}
                                {item.tags.slice(0, 2).map((tag) => (
                                  <span key={tag} className="scale-90">
                                    <Tag tag={tag} lang={lang} />
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-bg to-transparent" />
          </div>
        </div>
      </div>
    </div>
  )
}

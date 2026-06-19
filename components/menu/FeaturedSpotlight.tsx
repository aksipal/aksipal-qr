import { Sparkles } from 'lucide-react'
import type { Lang, MenuItem } from '@/lib/types'
import { t, menuStrings } from '@/lib/i18n'
import { formatPrice } from '@/lib/format'
import { DishImage } from './DishImage'

export function FeaturedSpotlight({
  item,
  lang,
  iconKey,
  currencySymbol,
}: {
  item: MenuItem
  lang: Lang
  iconKey: string
  currencySymbol: string
}) {
  return (
    <article className="relative overflow-hidden rounded-lg shadow-glow ring-1 ring-inset ring-accent/25">
      <DishImage
        src={item.image}
        alt={t(item.name, lang)}
        iconKey={iconKey}
        rounded="rounded-none"
        className="absolute inset-0 h-full w-full"
        sizes="(max-width: 680px) 100vw, 680px"
        priority
      />
      <div aria-hidden className="img-scrim absolute inset-0" />
      <div className="relative flex min-h-[208px] flex-col justify-end p-5">
        <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-bg/45 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-accent backdrop-blur-sm ring-1 ring-inset ring-accent/30">
          <Sparkles className="h-3 w-3" />
          {menuStrings.chefSpotlight[lang]}
        </span>
        <div className="flex items-end gap-3">
          <h3 className="font-display text-2xl font-medium italic leading-tight text-ink [text-wrap:balance]">
            {t(item.name, lang)}
          </h3>
          <span className="tabular ml-auto shrink-0 font-mono text-lg font-semibold text-accent">
            {formatPrice(item.price, currencySymbol)}
          </span>
        </div>
        <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-ink/75">
          {t(item.desc, lang)}
        </p>
      </div>
    </article>
  )
}

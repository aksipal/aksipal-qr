import { cn } from '@/lib/cn'
import type { Lang, MenuItem } from '@/lib/types'
import { t, menuStrings } from '@/lib/i18n'
import { formatPrice } from '@/lib/format'
import { Tag } from '@/components/ui/Tag'
import { DishImage } from './DishImage'

export function MenuItemRow({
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
  const soldOut = !!item.soldOut

  return (
    <div
      className={cn(
        'group/item flex gap-4 py-4 transition-opacity',
        soldOut && 'opacity-55',
      )}
    >
      {item.photo && (
        <DishImage
          src={item.image}
          alt={t(item.name, lang)}
          iconKey={iconKey}
          className={cn('h-[72px] w-[72px] shrink-0', soldOut && 'grayscale')}
          sizes="72px"
        />
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-end">
          <h3 className="font-display text-[17px] font-medium leading-tight tracking-[-0.005em] text-ink">
            {t(item.name, lang)}
          </h3>
          <span aria-hidden className="price-leader" />
          <span className="tabular shrink-0 font-mono text-[15px] font-medium text-ink">
            {soldOut ? (
              <span className="text-soldout line-through">
                {formatPrice(item.price, currencySymbol)}
              </span>
            ) : (
              formatPrice(item.price, currencySymbol)
            )}
          </span>
        </div>

        {item.desc && (
          <p className="clamp-2 mt-1 text-[13.5px] leading-relaxed text-muted">
            {t(item.desc, lang)}
          </p>
        )}

        {(item.tags.length > 0 || soldOut) && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {soldOut && (
              <span className="inline-flex items-center rounded-xs bg-soldout/15 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-soldout">
                {menuStrings.soldOut[lang]}
              </span>
            )}
            {item.tags.slice(0, 3).map((tag) => (
              <Tag key={tag} tag={tag} lang={lang} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

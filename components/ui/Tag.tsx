import { cn } from '@/lib/cn'
import type { ItemTag, Lang } from '@/lib/types'
import { tagLabels, tagIntent } from '@/lib/i18n'

const intentStyles = {
  accent: 'bg-accent/12 text-accent ring-1 ring-inset ring-accent/20',
  veg: 'bg-success/12 text-success ring-1 ring-inset ring-success/20',
  spicy: 'bg-accent-2/15 text-accent-2 ring-1 ring-inset ring-accent-2/25',
  neutral: 'bg-ink/[0.06] text-muted ring-1 ring-inset ring-ink/10',
} as const

export function Tag({
  tag,
  lang,
  className,
}: {
  tag: ItemTag
  lang: Lang
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-xs px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em]',
        intentStyles[tagIntent[tag]],
        className,
      )}
    >
      {tagLabels[tag][lang]}
    </span>
  )
}

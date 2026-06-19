import { Sparkles, Search } from 'lucide-react'
import { mavraMenu, groupByCategory } from '@/lib/data'
import { formatPrice } from '@/lib/format'
import { Tag } from '@/components/ui/Tag'
import { Monogram } from '@/components/ui/Monogram'
import { getCategoryIcon } from '@/lib/icons'

/** Landing'de telefon çerçevesi içinde canlı menü önizlemesi. */
export function PhonePreview() {
  const { business } = mavraMenu
  const grouped = groupByCategory(mavraMenu)
  const previewCats = grouped.slice(0, 3)
  const featured = mavraMenu.items.find((i) => i.featured)
  const featuredIcon =
    grouped.find((g) => g.category.id === featured?.categoryId)?.category.icon ?? 'utensils'
  const FeaturedIcon = getCategoryIcon(featuredIcon)
  const firstCat = previewCats[0]
  const firstItems = firstCat.items.slice(0, 3)

  return (
    <div className="relative mx-auto w-[290px] select-none">
      {/* Telefon gövdesi */}
      <div className="relative rounded-[42px] border border-border-strong bg-[#080706] p-2.5 shadow-pop">
        <div className="absolute left-1/2 top-2.5 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-[#080706]" />
        <div className="relative h-[600px] overflow-hidden rounded-[34px] bg-bg">
          <div className="mesh-bg absolute inset-0 opacity-90" />

          {/* İçerik */}
          <div className="relative h-full overflow-hidden px-4 pt-9">
            {/* Hero */}
            <div className="flex flex-col items-center text-center">
              <Monogram text={business.logoText} size={46} />
              <h3 className="mt-2.5 font-display text-[19px] font-medium leading-tight text-ink">
                {business.name}
              </h3>
              <p className="mt-1 text-[10.5px] leading-snug text-muted">
                {business.tagline.tr}
              </p>
            </div>

            {/* Yapışkan navigasyon mockup */}
            <div className="glass mt-3 -mx-4 border-b border-border/70 px-4 py-2">
              <div className="flex items-center gap-2">
                <Monogram text={business.logoText} size={22} />
                <span className="font-display text-[11px] font-medium text-ink">
                  {business.name}
                </span>
                <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface-2 text-muted">
                  <Search className="h-3 w-3" />
                </span>
              </div>
              <div className="no-scrollbar mt-2 flex gap-1.5 overflow-hidden">
                {previewCats.map((g, idx) => {
                  const Icon = getCategoryIcon(g.category.icon)
                  return (
                    <span
                      key={g.category.id}
                      className={
                        idx === 0
                          ? 'inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium text-on-accent shadow-glow'
                          : 'inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium text-muted'
                      }
                    >
                      <Icon className="h-2.5 w-2.5" />
                      {g.category.name.tr}
                    </span>
                  )
                })}
              </div>
            </div>

            {/* Öne çıkan kart */}
            {featured && (
              <div className="relative mt-3 overflow-hidden rounded-xl shadow-glow ring-1 ring-inset ring-accent/25">
                <div
                  className="flex h-[104px] items-center justify-center"
                  style={{
                    backgroundImage:
                      'radial-gradient(120% 100% at 20% 0%, rgb(var(--accent) / 0.28), transparent 55%), linear-gradient(150deg, rgb(var(--surface-3)), rgb(var(--surface-2)))',
                  }}
                >
                  <FeaturedIcon className="h-8 w-8 text-accent/50" strokeWidth={1.4} />
                </div>
                <div className="img-scrim absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-bg/45 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-accent ring-1 ring-inset ring-accent/30">
                    <Sparkles className="h-2 w-2" /> Şefin Önerisi
                  </span>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <span className="font-display text-[13px] font-medium italic text-ink">
                      {featured.name.tr}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-accent">
                      {formatPrice(featured.price, business.currencySymbol)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Kategori + birkaç ürün */}
            <div className="mt-3.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/12 text-accent">
                  {(() => {
                    const Icon = getCategoryIcon(firstCat.category.icon)
                    return <Icon className="h-2.5 w-2.5" />
                  })()}
                </span>
                <span className="font-display text-[14px] font-medium text-ink">
                  {firstCat.category.name.tr}
                </span>
              </div>
              <div className="surface-card mt-2 divide-y divide-border/70 rounded-xl px-3">
                {firstItems.map((item) => (
                  <div key={item.id} className="py-2.5">
                    <div className="flex items-end">
                      <span className="font-display text-[12.5px] font-medium text-ink">
                        {item.name.tr}
                      </span>
                      <span className="price-leader !mb-1.5" />
                      <span className="font-mono text-[11px] font-medium text-ink">
                        {formatPrice(item.price, business.currencySymbol)}
                      </span>
                    </div>
                    {item.tags[0] && (
                      <div className="mt-1">
                        <Tag tag={item.tags[0]} lang="tr" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alt fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg to-transparent" />
        </div>
      </div>
    </div>
  )
}

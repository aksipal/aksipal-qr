import { MapPin, Clock, Instagram } from 'lucide-react'
import type { Business, Lang } from '@/lib/types'
import { t, menuStrings } from '@/lib/i18n'
import { Monogram } from '@/components/ui/Monogram'

export function RestaurantHero({
  business,
  lang,
}: {
  business: Business
  lang: Lang
}) {
  return (
    <header className="relative px-5 pb-2 pt-10 text-center sm:px-6">
      <div className="flex flex-col items-center">
        <Monogram text={business.logoText} logoUrl={business.logoUrl} size={72} />
        <h1 className="mt-4 font-display text-[30px] font-medium leading-tight tracking-[-0.015em] text-ink [text-wrap:balance] sm:text-[36px]">
          {business.name}
        </h1>
        <p className="mt-2 max-w-sm text-pretty text-[14px] leading-relaxed text-muted">
          {t(business.tagline, lang)}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12.5px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="flex h-1.5 w-1.5 rounded-full bg-success ring-2 ring-success/25" />
            {menuStrings.open[lang]}
          </span>
          {business.hours?.[0] && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {business.hours[0].value}
            </span>
          )}
          {business.address?.district && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {business.address.district}, {business.address.city}
            </span>
          )}
          {business.social?.instagram && (
            <a
              href={`https://instagram.com/${business.social.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Instagram className="h-3.5 w-3.5" />@{business.social.instagram}
            </a>
          )}
        </div>
      </div>
    </header>
  )
}

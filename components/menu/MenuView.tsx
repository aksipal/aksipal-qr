'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import type { Lang, Menu } from '@/lib/types'
import { t, menuStrings } from '@/lib/i18n'
import { groupByCategory, getFeaturedItem } from '@/lib/data'
import { themeClass } from '@/lib/themes'
import { cn } from '@/lib/cn'
import { Monogram } from '@/components/ui/Monogram'
import { MeshBackground } from '@/components/layout/MeshBackground'
import { RestaurantHero } from './RestaurantHero'
import { CategoryStrip } from './CategoryStrip'
import { MenuCategorySection } from './MenuCategorySection'
import { FeaturedSpotlight } from './FeaturedSpotlight'
import { MenuItemRow } from './MenuItemRow'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ScrollTopButton } from './ScrollTopButton'
import { MenuFooter } from './MenuFooter'

const NAV_OFFSET = 140

export function MenuView({ menu }: { menu: Menu }) {
  const { business } = menu
  const [lang, setLang] = useState<Lang>(business.defaultLang)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  const grouped = useMemo(() => groupByCategory(menu), [menu])
  const featured = useMemo(() => getFeaturedItem(menu), [menu])
  const [activeId, setActiveId] = useState(grouped[0]?.category.id ?? '')

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const clickLock = useRef(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const isSearching = query.trim().length > 0

  // Türkçe-duyarlı arama (tüm dillerde ad + açıklama).
  const searchResults = useMemo(() => {
    if (!isSearching) return []
    const q = query.trim().toLocaleLowerCase('tr')
    return menu.items.filter((item) => {
      const haystack = [
        item.name.tr,
        item.name.en,
        item.desc.tr,
        item.desc.en,
      ]
        .join(' ')
        .toLocaleLowerCase('tr')
      return haystack.includes(q)
    })
  }, [query, isSearching, menu.items])

  // Scroll-spy: yapışkan navigasyonun hemen altındaki bölümü aktif yapar.
  useEffect(() => {
    if (isSearching) return
    const onScroll = () => {
      if (clickLock.current) return
      let current = grouped[0]?.category.id ?? ''
      for (const { category } of grouped) {
        const el = sectionRefs.current[category.id]
        if (el && el.getBoundingClientRect().top <= NAV_OFFSET) {
          current = category.id
        }
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [grouped, isSearching])

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus()
  }, [searchOpen])

  const handleSelectCategory = (id: string) => {
    const el = sectionRefs.current[id]
    if (!el) return
    setActiveId(id)
    clickLock.current = true
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => {
      clickLock.current = false
    }, 700)
  }

  const registerRef = (id: string, el: HTMLElement | null) => {
    sectionRefs.current[id] = el
  }

  return (
    <div className={cn('relative min-h-screen', themeClass(business.theme))}>
      <MeshBackground />

      <div className="mx-auto max-w-menu-wide animate-fade-up">
        <RestaurantHero business={business} lang={lang} />

        {/* Yapışkan navigasyon: kompakt kimlik + scroll-spy kategori şeridi */}
        <div className="glass sticky top-0 z-40 mt-4 border-b border-border/70">
          <div className="px-5 sm:px-6">
            <div className="flex h-14 items-center gap-3">
              <Monogram text={business.logoText} logoUrl={business.logoUrl} size={32} />
              <span className="truncate font-display text-[15px] font-medium text-ink">
                {business.name}
              </span>
              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => {
                    setSearchOpen((s) => !s)
                    if (searchOpen) setQuery('')
                  }}
                  aria-label={menuStrings.searchPlaceholder[lang]}
                  aria-expanded={searchOpen}
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border transition-colors',
                    searchOpen
                      ? 'border-accent/40 bg-accent/12 text-accent'
                      : 'border-border bg-surface-2/80 text-muted hover:text-ink',
                  )}
                >
                  {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
                </button>
                <LanguageSwitcher
                  langs={business.langs}
                  active={lang}
                  onChange={setLang}
                />
              </div>
            </div>

            <AnimatePresence initial={false}>
              {searchOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-2.5">
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={menuStrings.searchPlaceholder[lang]}
                      className="h-10 w-full rounded-sm border border-border bg-surface-2 px-3.5 text-[14px] text-ink placeholder:text-muted/70 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!isSearching && (
              <CategoryStrip
                categories={grouped.map((g) => g.category)}
                activeId={activeId}
                onSelect={handleSelectCategory}
                lang={lang}
              />
            )}
          </div>
        </div>

        <main id="icerik" className="px-5 pt-6 sm:px-6">
          {isSearching ? (
            <SearchResults
              results={searchResults}
              lang={lang}
              currencySymbol={business.currencySymbol}
              groupedIcons={Object.fromEntries(
                grouped.map((g) => [g.category.id, g.category.icon]),
              )}
            />
          ) : (
            <>
              {featured && (
                <div className="mb-8">
                  <FeaturedSpotlight
                    item={featured}
                    lang={lang}
                    iconKey={
                      grouped.find((g) => g.category.id === featured.categoryId)?.category
                        .icon ?? 'utensils'
                    }
                    currencySymbol={business.currencySymbol}
                  />
                </div>
              )}

              <div className="space-y-10">
                {grouped.map(({ category, items }) => (
                  <MenuCategorySection
                    key={category.id}
                    category={category}
                    items={items}
                    lang={lang}
                    currencySymbol={business.currencySymbol}
                    registerRef={registerRef}
                  />
                ))}
              </div>
            </>
          )}
        </main>

        <MenuFooter lang={lang} />
      </div>

      <ScrollTopButton />
    </div>
  )
}

function SearchResults({
  results,
  lang,
  currencySymbol,
  groupedIcons,
}: {
  results: Menu['items']
  lang: Lang
  currencySymbol: string
  groupedIcons: Record<string, string>
}) {
  if (results.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-lg text-ink">{menuStrings.noResults[lang]}</p>
        <p className="mt-1 text-[13.5px] text-muted">
          {lang === 'tr'
            ? 'Farklı bir kelime deneyin.'
            : 'Try a different keyword.'}
        </p>
      </div>
    )
  }
  return (
    <div>
      <p className="mb-3 text-[12px] uppercase tracking-label text-muted">
        {results.length} {lang === 'tr' ? 'sonuç' : 'results'}
      </p>
      <ul className="surface-card divide-y divide-border/70 rounded-md px-4 sm:px-5">
        {results.map((item) => (
          <li key={item.id}>
            <MenuItemRow
              item={item}
              lang={lang}
              iconKey={groupedIcons[item.categoryId] ?? 'utensils'}
              currencySymbol={currencySymbol}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

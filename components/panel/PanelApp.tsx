'use client'

import { useMemo, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Store,
  ListTree,
  Palette,
  QrCode,
  Eye,
  X,
  Check,
  ExternalLink,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import Link from 'next/link'
import type { Business, Lang, Menu, MenuCategory, MenuItem, ThemeId } from '@/lib/types'
import { saveMenuAction } from '@/lib/panel-actions'
import { langShort } from '@/lib/format'
import { cn } from '@/lib/cn'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'
import { BusinessTab } from './BusinessTab'
import { ThemeTab } from './ThemeTab'
import { MenuTab, type MenuActions } from './MenuTab'
import { LivePreview } from './LivePreview'
import { QrPanel } from './QrPanel'
import { AccountMenu, GuestMenuButton } from './AccountMenu'

type TabId = 'isletme' | 'menu' | 'tema' | 'qr'

const tabs: { id: TabId; label: string; icon: typeof Store }[] = [
  { id: 'isletme', label: 'İşletme', icon: Store },
  { id: 'menu', label: 'Menü', icon: ListTree },
  { id: 'tema', label: 'Tema', icon: Palette },
  { id: 'qr', label: 'QR Kod', icon: QrCode },
]

let idCounter = 1000
const newId = (prefix: string) => `${prefix}${++idCounter}`

export function PanelApp({
  initialMenu,
  demo = false,
  user,
}: {
  initialMenu: Menu
  demo?: boolean
  user?: { name?: string | null; email?: string | null }
}) {
  // Çalışma kopyası — kaydedilene kadar yerel.
  const [menu, setMenu] = useState<Menu>(() => structuredClone(initialMenu))
  const [tab, setTab] = useState<TabId>('isletme')
  const [previewLang, setPreviewLang] = useState<Lang>(menu.business.defaultLang)
  const [mobilePreview, setMobilePreview] = useState(false)
  const [savedToast, setSavedToast] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const updateBusiness = useCallback((partial: Partial<Business>) => {
    setMenu((m) => ({ ...m, business: { ...m.business, ...partial } }))
  }, [])

  const setTheme = useCallback((theme: ThemeId) => {
    setMenu((m) => ({ ...m, business: { ...m.business, theme } }))
  }, [])

  const actions: MenuActions = useMemo(
    () => ({
      addCategory: () =>
        setMenu((m) => ({
          ...m,
          categories: [
            ...m.categories,
            { id: newId('c'), name: { tr: 'Yeni Kategori', en: 'New Category' }, icon: 'utensils' },
          ],
        })),
      updateCategory: (id, partial) =>
        setMenu((m) => ({
          ...m,
          categories: m.categories.map((c) => (c.id === id ? { ...c, ...partial } : c)),
        })),
      deleteCategory: (id) =>
        setMenu((m) => ({
          ...m,
          categories: m.categories.filter((c) => c.id !== id),
          items: m.items.filter((it) => it.categoryId !== id),
        })),
      moveCategory: (id, dir) =>
        setMenu((m) => ({ ...m, categories: moveInArray(m.categories, (c) => c.id === id, dir) })),
      addItem: (categoryId) =>
        setMenu((m) => ({
          ...m,
          items: [
            ...m.items,
            {
              id: newId('i'),
              categoryId,
              name: { tr: 'Yeni Ürün', en: 'New Item' },
              desc: { tr: '', en: '' },
              price: 0,
              tags: [],
            } satisfies MenuItem,
          ],
        })),
      updateItem: (id, partial) =>
        setMenu((m) => ({
          ...m,
          items: m.items.map((it) => (it.id === id ? { ...it, ...partial } : it)),
        })),
      deleteItem: (id) =>
        setMenu((m) => ({ ...m, items: m.items.filter((it) => it.id !== id) })),
      moveItem: (id, dir) =>
        setMenu((m) => {
          const target = m.items.find((it) => it.id === id)
          if (!target) return m
          const sameCat = m.items.filter((it) => it.categoryId === target.categoryId)
          const reordered = moveInArray(sameCat, (it) => it.id === id, dir)
          // Kategorinin dizideki konumlarını koruyarak yeni sırayı yerleştir.
          let ri = 0
          const merged = m.items.map((it) =>
            it.categoryId === target.categoryId ? reordered[ri++] : it,
          )
          return { ...m, items: merged }
        }),
    }),
    [],
  )

  const handleSave = async () => {
    if (demo) {
      setErrorMsg('Bu bir demo önizlemedir — kaydetmek için Google ile giriş yapın.')
      window.setTimeout(() => setErrorMsg(null), 3500)
      return
    }
    setSaving(true)
    setErrorMsg(null)
    try {
      const res = await saveMenuAction(menu)
      if (res.ok) {
        setSavedToast(true)
        window.setTimeout(() => setSavedToast(false), 2200)
      } else {
        setErrorMsg(
          res.error === 'auth'
            ? 'Oturum gerekli — lütfen tekrar giriş yapın.'
            : 'Kaydedilemedi, lütfen tekrar deneyin.',
        )
        window.setTimeout(() => setErrorMsg(null), 4000)
      }
    } catch {
      setErrorMsg('Bir hata oluştu, lütfen tekrar deneyin.')
      window.setTimeout(() => setErrorMsg(null), 4000)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Topbar */}
      <header className="glass sticky top-0 z-50 border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-panel items-center gap-3 px-4 sm:px-6">
          <BrandMark />
          {demo ? (
            <span className="hidden items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[11.5px] font-medium text-accent sm:inline-flex">
              Demo önizleme
            </span>
          ) : (
            <span className="hidden items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-[11.5px] font-medium text-success sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Yayında
            </span>
          )}
          <div className="ml-auto flex items-center gap-2">
            <Button
              href={`/m/${menu.business.slug}`}
              external
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Menüyü aç <ExternalLink className="h-3.5 w-3.5" />
            </Button>
            <Button onClick={handleSave} size="sm" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Kaydediliyor
                </>
              ) : (
                'Kaydet'
              )}
            </Button>
            {demo ? (
              <GuestMenuButton />
            ) : (
              <AccountMenu name={user?.name} email={user?.email} />
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-panel px-4 py-6 sm:px-6 lg:py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Editör */}
          <div className="min-w-0">
            {/* Sekme navigasyonu */}
            <div className="no-scrollbar mb-6 flex gap-1 overflow-x-auto rounded-lg border border-border bg-surface/60 p-1">
              {tabs.map((tabItem) => {
                const isActive = tab === tabItem.id
                return (
                  <button
                    key={tabItem.id}
                    onClick={() => setTab(tabItem.id)}
                    className={cn(
                      'relative inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2 text-[13.5px] font-medium transition-colors',
                      isActive ? 'text-on-accent' : 'text-muted hover:text-ink',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="panel-tab"
                        className="absolute inset-0 -z-10 rounded-md bg-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <tabItem.icon className="h-4 w-4" />
                    {tabItem.label}
                  </button>
                )
              })}
            </div>

            <div className="min-h-[400px]">
              {tab === 'isletme' && (
                <BusinessTab business={menu.business} onChange={updateBusiness} />
              )}
              {tab === 'menu' && (
                <MenuTab
                  categories={menu.categories}
                  items={menu.items}
                  currencySymbol={menu.business.currencySymbol}
                  actions={actions}
                />
              )}
              {tab === 'tema' && <ThemeTab active={menu.business.theme} onChange={setTheme} />}
              {tab === 'qr' && (
                <QrPanel slug={menu.business.slug} businessName={menu.business.name} />
              )}
            </div>
          </div>

          {/* Masaüstü önizleme */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <PreviewLangToggle
                langs={menu.business.langs}
                active={previewLang}
                onChange={setPreviewLang}
              />
              <LivePreview menu={menu} lang={previewLang} />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobil önizleme tetikleyici */}
      <button
        onClick={() => setMobilePreview(true)}
        className="btn-gold fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-3 text-[14px] font-medium shadow-glow lg:hidden"
      >
        <Eye className="h-4 w-4" /> Önizleme
      </button>

      <AnimatePresence>
        {mobilePreview && (
          <>
            <motion.div
              className="fixed inset-0 z-[90] bg-bg/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobilePreview(false)}
            />
            <motion.div
              className="fixed inset-x-0 bottom-0 z-[91] rounded-t-xl border-t border-border bg-surface p-5 lg:hidden"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="mb-3 flex items-center justify-between">
                <PreviewLangToggle
                  langs={menu.business.langs}
                  active={previewLang}
                  onChange={setPreviewLang}
                />
                <button
                  onClick={() => setMobilePreview(false)}
                  aria-label="Kapat"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[72vh] overflow-hidden">
                <LivePreview menu={menu} lang={previewLang} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Kaydedildi toast */}
      <AnimatePresence>
        {savedToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="glass fixed bottom-20 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2 rounded-full border border-success/30 px-4 py-2.5 text-[13.5px] text-ink shadow-pop lg:bottom-6"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/20 text-success">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            Değişiklikler kaydedildi
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hata toast */}
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="glass fixed bottom-20 left-1/2 z-[95] flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full border border-accent-2/40 px-4 py-2.5 text-[13.5px] text-ink shadow-pop lg:bottom-6"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-accent-2" />
            {errorMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-panel px-4 pb-8 sm:px-6">
        <p className="text-center text-[12px] text-muted/70">
          {demo
            ? 'Bu bir demo önizlemedir — kendi menünü oluşturmak için giriş yap. '
            : 'Değişiklikler “Kaydet” ile menüne anında yansır. '}
          <Link href="/qr" className="text-muted hover:text-accent">
            Ana sayfa
          </Link>
        </p>
      </div>
    </div>
  )
}

function PreviewLangToggle({
  langs,
  active,
  onChange,
}: {
  langs: Lang[]
  active: Lang
  onChange: (l: Lang) => void
}) {
  if (langs.length < 2) return null
  return (
    <div className="mb-3 flex items-center justify-center gap-1 rounded-full border border-border bg-surface-2/80 p-0.5">
      {langs.map((lang) => (
        <button
          key={lang}
          onClick={() => onChange(lang)}
          className={cn(
            'rounded-full px-3 py-1 text-[12px] font-semibold transition-colors',
            active === lang ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink',
          )}
        >
          {langShort(lang)}
        </button>
      ))}
    </div>
  )
}

/** Bir öğeyi dizide yukarı/aşağı taşır (yeni dizi döndürür). */
function moveInArray<T>(arr: T[], match: (item: T) => boolean, dir: -1 | 1): T[] {
  const index = arr.findIndex(match)
  if (index === -1) return arr
  const target = index + dir
  if (target < 0 || target >= arr.length) return arr
  const copy = [...arr]
  ;[copy[index], copy[target]] = [copy[target], copy[index]]
  return copy
}

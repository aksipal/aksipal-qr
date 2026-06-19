'use client'

import { useEffect, useState, useCallback } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Cookie, X, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import {
  consentCategories,
  defaultConsent,
  readConsent,
  writeConsent,
  OPEN_CONSENT_EVENT,
  type ConsentState,
} from '@/lib/consent'
import { cn } from '@/lib/cn'

export function CookieConsent() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const [prefs, setPrefs] = useState<ConsentState>(defaultConsent)

  // İlk yüklemede saklı rıza yoksa banner'ı göster.
  useEffect(() => {
    const stored = readConsent()
    if (!stored) {
      setOpen(true)
    } else {
      setPrefs(stored)
    }
  }, [])

  // Footer "Çerez Ayarları" bağlantısı paneli yeniden açar.
  useEffect(() => {
    const handler = () => {
      const stored = readConsent()
      if (stored) setPrefs(stored)
      setShowDetails(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_CONSENT_EVENT, handler)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handler)
  }, [])

  const persist = useCallback((state: Omit<ConsentState, 'ts' | 'v'>) => {
    const full: ConsentState = {
      ...defaultConsent,
      ...state,
      v: defaultConsent.v,
      ts: new Date().toISOString(),
      zorunlu: true,
    }
    writeConsent(full)
    setPrefs(full)
    setOpen(false)
    setShowDetails(false)
  }, [])

  const acceptAll = () => persist({ zorunlu: true, islevsel: true, analitik: true })
  const rejectAll = () => persist({ zorunlu: true, islevsel: false, analitik: false })
  const saveChoices = () =>
    persist({ zorunlu: true, islevsel: prefs.islevsel, analitik: prefs.analitik })

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-bg/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => readConsent() && setOpen(false)}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Çerez tercihleri"
            className="fixed inset-x-3 bottom-3 z-[101] mx-auto max-w-2xl sm:inset-x-4 sm:bottom-4"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="surface-card overflow-hidden rounded-lg">
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                    <Cookie className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-lg font-medium text-ink">
                      Gizliliğinize değer veriyoruz
                    </h2>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                      Zorunlu çerezler sitenin çalışması için gereklidir. İşlevsel ve
                      analitik çerezleri yalnızca onayınızla kullanırız. Tercihinizi
                      dilediğiniz zaman değiştirebilirsiniz. Ayrıntılar için{' '}
                      <Link
                        href="/cerez-politikasi"
                        className="text-accent underline-offset-2 hover:underline"
                      >
                        Çerez Politikası
                      </Link>
                      .
                    </p>
                  </div>
                  {readConsent() && (
                    <button
                      onClick={() => setOpen(false)}
                      aria-label="Kapat"
                      className="rounded-full p-1.5 text-muted hover:bg-surface-2 hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {showDetails && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-2.5 border-t border-border pt-4">
                        {consentCategories.map((cat) => {
                          const isLocked = cat.locked
                          const checked = isLocked
                            ? true
                            : (prefs[cat.key as 'islevsel' | 'analitik'] as boolean)
                          return (
                            <div
                              key={cat.key}
                              className="flex items-start justify-between gap-4 rounded-md bg-surface-2/60 p-3"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[13.5px] font-medium text-ink">
                                  {isLocked && (
                                    <ShieldCheck className="h-3.5 w-3.5 text-success" />
                                  )}
                                  {cat.title}
                                </div>
                                <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
                                  {cat.desc}
                                </p>
                              </div>
                              <Toggle
                                checked={checked}
                                disabled={isLocked}
                                onChange={(v) =>
                                  setPrefs((p) => ({
                                    ...p,
                                    [cat.key]: v,
                                  }))
                                }
                              />
                            </div>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Eşit ağırlıklı butonlar (KVKK: reddet = kabul prominence) */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <button
                    onClick={rejectAll}
                    className="h-11 rounded-sm border border-border bg-surface-2 px-4 text-[14px] font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-3"
                  >
                    Hepsini Reddet
                  </button>
                  <button
                    onClick={() => setShowDetails((s) => !s)}
                    aria-expanded={showDetails}
                    className="h-11 rounded-sm border border-border bg-surface-2 px-4 text-[14px] font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-3"
                  >
                    {showDetails ? 'Gizle' : 'Tercihleri Yönet'}
                  </button>
                  <button
                    onClick={showDetails ? saveChoices : acceptAll}
                    className="btn-gold h-11 rounded-sm px-4 text-[14px] font-medium shadow-rim transition-all hover:brightness-105"
                  >
                    {showDetails ? 'Seçimi Kaydet' : 'Hepsini Kabul Et'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function Toggle({
  checked,
  disabled,
  onChange,
}: {
  checked: boolean
  disabled?: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200',
        checked ? 'bg-accent' : 'bg-surface-3 ring-1 ring-inset ring-border-strong',
        disabled && 'cursor-not-allowed opacity-70',
      )}
    >
      <span
        className={cn(
          'inline-block h-[18px] w-[18px] transform rounded-full bg-bg shadow transition-transform duration-200',
          checked ? 'translate-x-[22px]' : 'translate-x-[3px]',
        )}
      />
    </button>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { doSignOut } from '@/lib/auth-actions'
import { cn } from '@/lib/cn'

export function AccountMenu({
  name,
  email,
}: {
  name?: string | null
  email?: string | null
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const display = name?.trim() || email?.split('@')[0] || 'Hesabım'
  const initial = (display[0] ?? 'A').toLocaleUpperCase('tr')

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-border bg-surface-2/80 py-1 pl-1 pr-2 transition-colors hover:border-border-strong"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 font-display text-[13px] font-medium text-accent ring-1 ring-inset ring-accent/25">
          {initial}
        </span>
        <span className="hidden max-w-[120px] truncate text-[13px] font-medium text-ink sm:block">
          {display}
        </span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-muted transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.33, 1, 0.68, 1] }}
            role="menu"
            className="surface-card absolute right-0 top-[calc(100%+8px)] z-50 w-60 overflow-hidden rounded-lg p-1.5 shadow-pop"
          >
            <div className="flex items-center gap-2.5 px-2.5 py-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-display text-[15px] font-medium text-accent ring-1 ring-inset ring-accent/25">
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-medium text-ink">{display}</p>
                {email && (
                  <p className="truncate text-[12px] text-muted">{email}</p>
                )}
              </div>
            </div>

            <div className="my-1 h-px bg-border" />

            <form action={doSignOut}>
              <button
                type="submit"
                role="menuitem"
                className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-[13.5px] text-ink transition-colors hover:bg-surface-2"
              >
                <LogOut className="h-4 w-4 text-muted" />
                Çıkış yap
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Demo modunda (giriş yokken) gösterilen "Giriş yap" düğmesi. */
export function GuestMenuButton() {
  return (
    <a
      href="/giris"
      className="flex items-center gap-2 rounded-full border border-border bg-surface-2/80 py-1.5 pl-3 pr-3 text-[13px] font-medium text-ink transition-colors hover:border-border-strong"
    >
      <UserRound className="h-4 w-4 text-muted" />
      Giriş yap
    </a>
  )
}

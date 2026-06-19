'use client'

import { useEffect, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { ArrowRight, Check, Loader2, Store, X } from 'lucide-react'
import { slugify } from '@/lib/slug'
import { checkSlugAction, createMenuAction } from '@/lib/panel-actions'
import { doSignOut } from '@/lib/auth-actions'
import { cn } from '@/lib/cn'
import { BrandMark } from '@/components/ui/BrandMark'
import { MeshBackground } from '@/components/layout/MeshBackground'

type SlugState = 'idle' | 'checking' | 'ok' | 'taken' | 'short'

export function Onboarding({ siteUrl }: { siteUrl: string }) {
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [slugTouched, setSlugTouched] = useState(false)
  const [slugState, setSlugState] = useState<SlugState>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>()

  const runCheck = (value: string) => {
    const s = slugify(value)
    if (s.length < 3) {
      setSlugState(s.length === 0 ? 'idle' : 'short')
      return
    }
    setSlugState('checking')
    clearTimeout(timer.current)
    timer.current = setTimeout(async () => {
      const res = await checkSlugAction(s)
      setSlug(res.slug)
      setSlugState(res.available ? 'ok' : 'taken')
    }, 400)
  }

  const onNameChange = (value: string) => {
    setName(value)
    if (!slugTouched) {
      const s = slugify(value)
      setSlug(s)
      runCheck(value)
    }
  }

  const onSlugChange = (value: string) => {
    setSlugTouched(true)
    const s = slugify(value)
    setSlug(s)
    runCheck(s)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  const canSubmit = name.trim().length > 0 && slug.length >= 3 && slugState !== 'taken'
  const host = siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <main
      id="icerik"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 py-10"
    >
      <MeshBackground />

      <form action={doSignOut} className="absolute right-5 top-5">
        <button
          type="submit"
          className="text-[13px] text-muted transition-colors hover:text-ink"
        >
          Çıkış yap
        </button>
      </form>

      <div className="mb-8">
        <BrandMark href="/qr" />
      </div>

      <div className="w-full max-w-md">
        <div className="surface-card rounded-xl p-6 sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/12 text-accent ring-1 ring-inset ring-accent/20">
            <Store className="h-5 w-5" />
          </span>
          <h1 className="mt-4 font-display text-[26px] font-medium leading-tight tracking-[-0.015em] text-ink">
            Menünü oluştur
          </h1>
          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
            İşletme adını ve kalıcı menü adresini seç. QR kodun bu adrese işaret
            edecek ve <strong className="text-ink/90">asla değişmeyecek</strong>.
          </p>

          <form action={createMenuAction} className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-ink">
                İşletme adı
              </label>
              <input
                id="name"
                name="name"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="Örn. Mavra Kahve & Bistro"
                autoComplete="off"
                required
                className="h-12 w-full rounded-sm border border-border bg-surface-2 px-3.5 text-[15px] text-ink placeholder:text-muted/60 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>

            <div>
              <label htmlFor="slug" className="mb-1.5 block text-[13px] font-medium text-ink">
                Menü adresi
              </label>
              <div
                className={cn(
                  'flex h-12 items-center rounded-sm border bg-surface-2 pl-3.5 pr-2 transition-colors focus-within:ring-2 focus-within:ring-accent/30',
                  slugState === 'taken'
                    ? 'border-accent-2/50'
                    : slugState === 'ok'
                      ? 'border-success/50'
                      : 'border-border focus-within:border-accent/40',
                )}
              >
                <span className="shrink-0 select-none text-[14px] text-muted/70">
                  {host}/m/
                </span>
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  onChange={(e) => onSlugChange(e.target.value)}
                  placeholder="isletme-adi"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent px-0.5 text-[14px] text-ink placeholder:text-muted/50 focus:outline-none"
                />
                <span className="ml-1.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  {slugState === 'checking' && (
                    <Loader2 className="h-4 w-4 animate-spin text-muted" />
                  )}
                  {slugState === 'ok' && <Check className="h-4 w-4 text-success" />}
                  {slugState === 'taken' && <X className="h-4 w-4 text-accent-2" />}
                </span>
              </div>
              <p
                className={cn(
                  'mt-1.5 text-[12px]',
                  slugState === 'taken'
                    ? 'text-accent-2'
                    : slugState === 'ok'
                      ? 'text-success'
                      : 'text-muted/70',
                )}
              >
                {slugState === 'taken'
                  ? 'Bu adres alınmış — başka bir şey dene.'
                  : slugState === 'ok'
                    ? 'Bu adres uygun ✓'
                    : slugState === 'short'
                      ? 'En az 3 karakter olmalı.'
                      : 'Sadece harf, rakam ve tire. Daha sonra değiştirilemez.'}
              </p>
            </div>

            <SubmitButton disabled={!canSubmit} />
          </form>
        </div>

        <p className="mt-5 text-center text-[12px] text-muted/70">
          Birkaç örnek ürünle başlarsın; hepsini düzenleyebilir veya silebilirsin.
        </p>
      </div>
    </main>
  )
}

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="btn-gold flex h-12 w-full items-center justify-center gap-2 rounded-sm text-[15px] font-medium shadow-rim transition-all hover:brightness-105 disabled:pointer-events-none disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Oluşturuluyor…
        </>
      ) : (
        <>
          Menüyü oluştur <ArrowRight className="h-4 w-4" />
        </>
      )}
    </button>
  )
}

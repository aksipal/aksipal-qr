'use client'

import { Lock } from 'lucide-react'
import type { Business, Lang } from '@/lib/types'
import { FormField, TextInput, TextArea } from './fields'

const allLangs: { id: Lang; label: string }[] = [
  { id: 'tr', label: 'Türkçe' },
  { id: 'en', label: 'English' },
]

export function BusinessTab({
  business,
  onChange,
}: {
  business: Business
  onChange: (partial: Partial<Business>) => void
}) {
  const toggleLang = (lang: Lang) => {
    const has = business.langs.includes(lang)
    let next = has
      ? business.langs.filter((l) => l !== lang)
      : [...business.langs, lang]
    if (next.length === 0) next = [lang] // en az bir dil
    const defaultLang = next.includes(business.defaultLang) ? business.defaultLang : next[0]
    onChange({ langs: next, defaultLang })
  }

  return (
    <div className="space-y-6">
      <FormField label="İşletme adı" htmlFor="bname">
        <TextInput
          id="bname"
          value={business.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="Örn. Mavra Kahve & Bistro"
        />
      </FormField>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Alt başlık (TR)">
          <TextArea
            value={business.tagline.tr}
            onChange={(e) => onChange({ tagline: { ...business.tagline, tr: e.target.value } })}
            placeholder="Kısa, iştah açıcı bir slogan"
          />
        </FormField>
        <FormField label="Subtitle (EN)">
          <TextArea
            value={business.tagline.en}
            onChange={(e) => onChange({ tagline: { ...business.tagline, en: e.target.value } })}
            placeholder="Short, appetizing tagline"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Logo harfi" hint="Logo yüklenene kadar bu harf gösterilir.">
          <TextInput
            value={business.logoText}
            maxLength={2}
            onChange={(e) => onChange({ logoText: e.target.value.toUpperCase() })}
            placeholder="M"
          />
        </FormField>
        <FormField
          label="Menü adresi (kalıcı)"
          hint="QR kodun bu adrese işaret eder — değiştirilemez."
        >
          <div className="flex h-11 items-center gap-2 rounded-sm border border-border bg-surface-2/60 px-3.5 text-[14px] text-muted">
            <span className="truncate">/m/{business.slug}</span>
            <Lock className="ml-auto h-3.5 w-3.5 shrink-0 text-muted/60" />
          </div>
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Telefon">
          <TextInput
            value={business.phone ?? ''}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="+90 ..."
          />
        </FormField>
        <FormField label="Instagram kullanıcı adı">
          <TextInput
            value={business.social?.instagram ?? ''}
            onChange={(e) =>
              onChange({ social: { ...business.social, instagram: e.target.value } })
            }
            placeholder="kullaniciadi"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="İlçe">
          <TextInput
            value={business.address?.district ?? ''}
            onChange={(e) =>
              onChange({ address: { ...business.address, district: e.target.value } })
            }
            placeholder="Çeşme"
          />
        </FormField>
        <FormField label="Şehir">
          <TextInput
            value={business.address?.city ?? ''}
            onChange={(e) =>
              onChange({ address: { ...business.address, city: e.target.value } })
            }
            placeholder="İzmir"
          />
        </FormField>
      </div>

      <FormField label="Menü dilleri" hint="Müşteri menüde diller arasında geçiş yapabilir.">
        <div className="flex flex-wrap gap-2">
          {allLangs.map((lang) => {
            const active = business.langs.includes(lang.id)
            return (
              <button
                key={lang.id}
                onClick={() => toggleLang(lang.id)}
                className={
                  active
                    ? 'inline-flex items-center gap-2 rounded-sm border border-accent/40 bg-accent/12 px-3.5 py-2 text-[13.5px] font-medium text-accent'
                    : 'inline-flex items-center gap-2 rounded-sm border border-border bg-surface-2 px-3.5 py-2 text-[13.5px] text-muted hover:text-ink'
                }
              >
                {lang.label}
                {business.defaultLang === lang.id && active && (
                  <span className="rounded-xs bg-accent/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide">
                    Varsayılan
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </FormField>
    </div>
  )
}

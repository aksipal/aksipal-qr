/** Çerez rıza durumu yönetimi (KVKK Çerez Rehberi 2025 uyumlu). */

export const CONSENT_COOKIE = 'aksipal_cookie_consent'
export const CONSENT_VERSION = 1
/** Yeniden sorma eşiği (gün). */
const MAX_AGE_DAYS = 365

export interface ConsentState {
  v: number
  ts: string
  zorunlu: true
  islevsel: boolean
  analitik: boolean
}

export const defaultConsent: ConsentState = {
  v: CONSENT_VERSION,
  ts: '',
  zorunlu: true,
  islevsel: false,
  analitik: false,
}

export type ConsentCategory = 'islevsel' | 'analitik'

export const consentCategories: {
  key: ConsentCategory | 'zorunlu'
  locked?: boolean
  title: string
  desc: string
}[] = [
  {
    key: 'zorunlu',
    locked: true,
    title: 'Zorunlu Çerezler',
    desc: 'Sitenin çalışması, oturum ve güvenlik için gereklidir. Her zaman aktiftir, kapatılamaz.',
  },
  {
    key: 'islevsel',
    title: 'İşlevsel Çerezler',
    desc: 'Dil ve tema tercihiniz gibi ayarları hatırlar. Deneyimi iyileştirir.',
  },
  {
    key: 'analitik',
    title: 'Analitik Çerezler',
    desc: 'Sitenin nasıl kullanıldığını anonim olarak ölçmemize yardımcı olur. Rızanıza bağlıdır.',
  },
]

export function readConsent(): ConsentState | null {
  if (typeof document === 'undefined') return null
  try {
    const raw = localStorage.getItem(CONSENT_COOKIE)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ConsentState
    if (parsed.v !== CONSENT_VERSION) return null
    if (parsed.ts) {
      const ageDays = (Date.now() - new Date(parsed.ts).getTime()) / 86_400_000
      if (ageDays > MAX_AGE_DAYS) return null
    }
    return parsed
  } catch {
    return null
  }
}

export function writeConsent(state: ConsentState) {
  if (typeof document === 'undefined') return
  const value = JSON.stringify(state)
  try {
    localStorage.setItem(CONSENT_COOKIE, value)
  } catch {
    /* localStorage erişilemezse sessiz geç */
  }
  const maxAge = MAX_AGE_DAYS * 86_400
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`
}

/** Footer'daki "Çerez Ayarları" bağlantısı bu olayı tetikler. */
export const OPEN_CONSENT_EVENT = 'aksipal:open-consent'
export function openConsentSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT))
  }
}

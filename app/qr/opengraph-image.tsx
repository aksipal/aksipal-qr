import { renderLandingOg, OG_SIZE } from '@/lib/og'

export const runtime = 'edge'
export const alt = 'Aksipal QR Menü — Ücretsiz, sınırsız ve kalıcı QR menü'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function QrOgImage() {
  return renderLandingOg()
}

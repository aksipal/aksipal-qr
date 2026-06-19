import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Aksipal QR Menü',
    short_name: 'Aksipal',
    description: 'Ücretsiz, sınırsız ve kalıcı dijital QR restoran menüsü',
    start_url: '/qr',
    display: 'standalone',
    background_color: '#0E0D0B',
    theme_color: '#0E0D0B',
    lang: 'tr',
    orientation: 'portrait',
    categories: ['food', 'business', 'utilities'],
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
    ],
  }
}

/** Site geneli sabitler — tek kaynak. */
export const siteConfig = {
  name: 'Aksipal QR Menü',
  shortName: 'Aksipal',
  description:
    'Restoran ve kafeler için ücretsiz, sınırsız ve kalıcı QR menü. Google ile giriş yap, menünü oluştur, QR kodunu bir kez bas, yıllarca kullan.',
  // Ürünün yayınlandığı adres (canonical, sitemap, OG, QR linkleri).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aksipal-qr.com',
  brand: {
    // MARKA linki: sağ alttaki "Tasarım: Aksipal" ve menü altı "Powered by"
    // buraya yönlenir — bu, ürün adresi DEĞİL, asıl Aksipal markasıdır.
    href: 'https://aksipal.com',
    label: 'Aksipal',
  },
  contactEmail: 'iletisim@aksipal.com',
  locale: 'tr_TR',
  themeColor: '#0E0D0B',
} as const

/** Mutlak URL üretir (canonical, OG, sitemap için). */
export function absoluteUrl(path = ''): string {
  const base = siteConfig.url.replace(/\/$/, '')
  return path ? `${base}${path.startsWith('/') ? '' : '/'}${path}` : base
}

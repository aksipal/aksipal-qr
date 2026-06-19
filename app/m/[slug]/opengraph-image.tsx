import { getMenuBySlug } from '@/lib/data'
import { renderMenuOg, OG_SIZE } from '@/lib/og'

export const runtime = 'edge'
export const alt = 'QR Menü'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function MenuOgImage({ params }: { params: { slug: string } }) {
  const menu = getMenuBySlug(params.slug)
  return renderMenuOg({
    name: menu?.business.name ?? 'QR Menü',
    tagline: menu ? menu.business.tagline.tr : 'Aksipal QR Menü',
    initial: menu?.business.logoText ?? 'A',
  })
}

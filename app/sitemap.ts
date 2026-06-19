import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'
import { getAllMenuSlugs } from '@/lib/data'

export const revalidate = 3600

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/qr'), lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    {
      url: absoluteUrl('/gizlilik-politikasi'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/cerez-politikasi'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/kullanim-kosullari'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  const menuRoutes: MetadataRoute.Sitemap = getAllMenuSlugs().map(({ slug, updatedAt }) => ({
    url: absoluteUrl(`/m/${slug}`),
    lastModified: updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [...staticRoutes, ...menuRoutes]
}

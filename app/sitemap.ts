import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za').replace(/\/$/, '')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await cms.getEntries('services')
  return [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/wendy-house-price-guide`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/video-gallery`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    ...services.map(service => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}

import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za').replace(/\/$/, '')
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/', '/admin/'] },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

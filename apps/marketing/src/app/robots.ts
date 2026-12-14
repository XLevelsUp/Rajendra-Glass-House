import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://rajendraglasshouse.com'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Keep the admin panel and private/internal routes out of search indexes.
      disallow: ['/admin/', '/private/', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

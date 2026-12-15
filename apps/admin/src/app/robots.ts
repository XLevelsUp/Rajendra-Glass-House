import type { MetadataRoute } from 'next';

// Keep the admin subdomain out of search engines entirely.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}

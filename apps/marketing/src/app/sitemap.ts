import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import { buildCategoryTree, type DbCategory } from '@/lib/supabase/types'

// Re-generate at most once a minute so newly published categories appear.
export const revalidate = 60

// Next.js 14.2.x writes each URL into <loc> verbatim without XML-escaping, so a
// bare "&" between query params yields invalid XML. Entity-escape it ourselves.
// (Remove this if Next is upgraded to a version that escapes sitemap URLs.)
const xmlEscape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://rajendraglasshouse.com'
  const now = new Date()

  // ── Static, always-present routes ─────────────────────────────────────────
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl,               lastModified: now, changeFrequency: 'weekly',  priority: 1 },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/about`,    lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`,  lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy`,  lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${baseUrl}/terms`,    lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
  ]

  // ── Product category + sub-category filter pages (from Supabase) ──────────
  // These are the browsable landing pages, e.g.
  //   /products?category=mirror
  //   /products?category=mirror&subcategory=aluminium-framed-mirror
  // RLS only exposes active categories to the public client; we also filter
  // defensively so inactive categories never leak into the sitemap.
  let categoryRoutes: MetadataRoute.Sitemap = []
  try {
    const supabase = await createClient()
    const { data: dbCategories } = await supabase
      .from('categories')
      .select('*')
      .order('display_order', { ascending: true })

    const categories = buildCategoryTree((dbCategories || []) as DbCategory[])

    categoryRoutes = categories
      .filter((cat) => cat.isActive)
      .flatMap((cat) => [
        {
          url: `${baseUrl}/products?category=${cat.id}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority: 0.7,
        },
        ...cat.subCategories
          .filter((sub) => sub.isActive)
          .map((sub) => ({
            url: xmlEscape(`${baseUrl}/products?category=${cat.id}&subcategory=${sub.id}`),
            lastModified: now,
            changeFrequency: 'weekly' as const,
            priority: 0.6,
          })),
      ])
  } catch {
    // If Supabase is unreachable at build time, ship the static routes only.
  }

  return [...staticRoutes, ...categoryRoutes]
}

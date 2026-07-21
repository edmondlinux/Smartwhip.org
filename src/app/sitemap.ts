import type { MetadataRoute } from 'next'
import { getAllTowns } from '@/lib/towns'
import { posts } from '@/app/blog/posts-data'
import { SITE_URL } from '@/configs/app.config'

export default function sitemap(): MetadataRoute.Sitemap {
  const towns = getAllTowns()
  const now = new Date().toISOString()

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ]

  const blogPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date).toISOString(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const townPages: MetadataRoute.Sitemap = towns.map((t) => ({
    url: `${SITE_URL}/buy/${t.countrySlug}/${t.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [...staticPages, ...blogPages, ...townPages]
}

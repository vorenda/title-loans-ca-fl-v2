import { MetadataRoute } from 'next'
import { getServices, getStatePages, getCityPagesByState } from '@/lib/payload'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

  const [services, statePages] = await Promise.all([
    getServices(),
    getStatePages(),
  ])

  const sitemap: MetadataRoute.Sitemap = [
    // Homepage (highest priority)
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    // Services index
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Locations index
    {
      url: `${baseUrl}/locations`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Static pages
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/apply`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  // Service Pillar Pages (high priority)
  for (const service of services) {
    sitemap.push({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  }

  // State Hub Pages (high priority - power brokers)
  for (const statePage of statePages) {
    sitemap.push({
      url: `${baseUrl}/locations/${statePage.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    })

    // City Pages (conversion pages)
    const cityPages = await getCityPagesByState(statePage.slug)
    for (const cityPage of cityPages) {
      sitemap.push({
        url: `${baseUrl}/locations/${statePage.slug}/${cityPage.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }
  }

  return sitemap
}

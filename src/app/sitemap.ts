import type { MetadataRoute } from 'next'
import { SERVICIOS } from '@/data/oferta'
import { SITIO } from '@/lib/seo'

const BASE = new URL(SITIO.url).origin

export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date()
  return [
    { url: `${BASE}/`, lastModified: ahora, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/servicios`, lastModified: ahora, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/carta`, lastModified: ahora, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/condiciones`, lastModified: ahora, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/cotizar`, lastModified: ahora, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/packs`, lastModified: ahora, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICIOS.filter((servicio) => servicio.tipo !== 'medida').map((servicio) => ({
      url: `${BASE}/packs/${servicio.slug}`, lastModified: ahora, changeFrequency: 'monthly' as const, priority: 0.8,
    })),
  ]
}

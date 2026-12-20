export interface UKPlace {
  name: string
  slug: string
  country: string
  countrySlug: string
  region?: string
}

function toSlug(name: string): string {
  return (
    'smartwhip-' +
    name
      .toLowerCase()
      .replace(/['']/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  )
}

function normaliseCountry(region: string): {
  country: string
  countrySlug: string
} {
  const r = region.toLowerCase()
  if (r.includes('scotland'))
    return { country: 'Scotland', countrySlug: 'scotland' }
  if (r.includes('wales') || r.includes('cymru'))
    return { country: 'Wales', countrySlug: 'wales' }
  if (r.includes('northern ireland'))
    return { country: 'Northern Ireland', countrySlug: 'northern-ireland' }
  return { country: 'England', countrySlug: 'england' }
}

export async function searchUKPlaces(
  query: string,
  limit = 8
): Promise<UKPlace[]> {
  if (!query || query.trim().length < 2) return []
  try {
    const url = `https://api.postcodes.io/places?q=${encodeURIComponent(query.trim())}&limit=${limit}`
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) return []
    const data = await res.json()
    if (!data.result || !Array.isArray(data.result)) return []

    const seen = new Set<string>()
    const places: UKPlace[] = []

    for (const item of data.result) {
      const rawName: string = item.name_1 || item.name_2 || ''
      if (!rawName) continue
      const key = rawName.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      const region: string = item.country_name || item.region_name || ''
      const { country, countrySlug } = normaliseCountry(region)
      places.push({
        name: rawName,
        slug: toSlug(rawName),
        country,
        countrySlug,
        region: item.region_name || undefined,
      })
    }
    return places
  } catch {
    return []
  }
}

export async function resolveUKPlace(
  townName: string
): Promise<UKPlace | null> {
  const results = await searchUKPlaces(townName, 1)
  if (results.length > 0) return results[0]
  return {
    name: townName
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    slug: toSlug(townName),
    country: 'England',
    countrySlug: 'england',
  }
}

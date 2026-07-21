import { NextRequest, NextResponse } from 'next/server'
import { getAllTowns, nameToSlug, type TownWithCountry } from '@/lib/towns'
import { searchUKPlaces } from '@/lib/uk-places'

const ALL_TOWNS = getAllTowns()

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') ?? ''
  if (!q || q.trim().length < 2) {
    return NextResponse.json([])
  }

  const query = q.trim().toLowerCase()

  const localMatches = ALL_TOWNS.filter((t) =>
    t.name.toLowerCase().includes(query)
  ).slice(0, 6)

  const localSlugs = new Set(localMatches.map((t) => t.slug))

  let apiResults: TownWithCountry[] = []

  if (localMatches.length < 6) {
    try {
      const places = await searchUKPlaces(q.trim(), 10)
      apiResults = places
        .filter((p) => !localSlugs.has(p.slug))
        .map((p) => ({
          name: p.name,
          slug: nameToSlug(p.name),
          country: p.country,
          countrySlug: p.countrySlug,
          isDynamic: true,
        }))
        .slice(0, 6 - localMatches.length)
    } catch {
    }
  }

  const combined = [...localMatches, ...apiResults]

  return NextResponse.json(combined)
}

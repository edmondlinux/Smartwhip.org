import englandTowns from '@/content/towns/england.json'
import scotlandTowns from '@/content/towns/scotland.json'
import walesTowns from '@/content/towns/wales.json'
import northernIrelandTowns from '@/content/towns/northern-ireland.json'
import { getNearbyByDistance } from '@/lib/town-coords'

export interface Town {
  name: string
  slug: string
}

export interface TownWithCountry extends Town {
  country: string
  countrySlug: string
  isDynamic?: boolean
}

export const COUNTRIES: Record<string, { label: string; towns: Town[] }> = {
  england: { label: 'England', towns: englandTowns },
  scotland: { label: 'Scotland', towns: scotlandTowns },
  wales: { label: 'Wales', towns: walesTowns },
  'northern-ireland': { label: 'Northern Ireland', towns: northernIrelandTowns },
}

export function slugToName(slug: string): string {
  return slug
    .replace(/^smartwhip-/, '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function nameToSlug(name: string): string {
  return (
    'smartwhip-' +
    name
      .toLowerCase()
      .replace(/['']/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  )
}

export function getAllTowns(): TownWithCountry[] {
  return Object.entries(COUNTRIES).flatMap(([countrySlug, { label, towns }]) =>
    towns.map((town) => ({ ...town, country: label, countrySlug }))
  )
}

export function getTownsByCountry(countrySlug: string): Town[] {
  return COUNTRIES[countrySlug]?.towns ?? []
}

export function getTown(
  countrySlug: string,
  townSlug: string
): TownWithCountry | undefined {
  const country = COUNTRIES[countrySlug]
  if (!country) return undefined
  const town = country.towns.find((t) => t.slug === townSlug)
  if (!town) return undefined
  return { ...town, country: country.label, countrySlug }
}

export function getDynamicTown(
  countrySlug: string,
  townSlug: string
): TownWithCountry {
  const country = COUNTRIES[countrySlug]
  const countryLabel = country?.label ?? 'England'
  const name = slugToName(townSlug)
  return {
    name,
    slug: townSlug,
    country: countryLabel,
    countrySlug: countrySlug in COUNTRIES ? countrySlug : 'england',
    isDynamic: true,
  }
}

export function getNearbyTowns(
  countrySlug: string,
  currentSlug: string,
  limit = 6
): Town[] {
  const towns = getTownsByCountry(countrySlug)
  const nearbySlugs = getNearbyByDistance(countrySlug, towns, currentSlug, limit)
  return nearbySlugs
    .map((s) => towns.find((t) => t.slug === s))
    .filter((t): t is Town => t !== undefined)
}

export function getMoreTowns(
  countrySlug: string,
  currentSlug: string,
  skip = 6,
  limit = 18
): Town[] {
  const towns = getTownsByCountry(countrySlug)
  return towns.filter((t) => t.slug !== currentSlug).slice(skip, skip + limit)
}

export function getCrossTowns(
  currentCountrySlug: string,
  limit = 8
): TownWithCountry[] {
  return Object.entries(COUNTRIES)
    .filter(([k]) => k !== currentCountrySlug)
    .flatMap(([countrySlug, { label, towns }]) =>
      towns.slice(0, Math.ceil(limit / 3)).map((t) => ({
        ...t,
        country: label,
        countrySlug,
      }))
    )
    .slice(0, limit)
}

/** Approximate geographic coordinates for UK towns used for proximity-based "Nearby Areas" links.
 * Keys are `countrySlug/townSlug` to avoid collisions (e.g. Bangor in both Wales and NI). */

interface Coords {
  lat: number
  lng: number
}

/** Key format: `countrySlug/townSlug` */
export const TOWN_COORDS: Record<string, Coords> = {
  // England
  'england/smartwhip-london': { lat: 51.5074, lng: -0.1278 },
  'england/smartwhip-manchester': { lat: 53.4808, lng: -2.2426 },
  'england/smartwhip-birmingham': { lat: 52.4862, lng: -1.8904 },
  'england/smartwhip-leeds': { lat: 53.8008, lng: -1.5491 },
  'england/smartwhip-liverpool': { lat: 53.4084, lng: -2.9916 },
  'england/smartwhip-sheffield': { lat: 53.3811, lng: -1.4701 },
  'england/smartwhip-bristol': { lat: 51.4545, lng: -2.5879 },
  'england/smartwhip-newcastle': { lat: 54.9783, lng: -1.6178 },
  'england/smartwhip-nottingham': { lat: 52.9548, lng: -1.1581 },
  'england/smartwhip-leicester': { lat: 52.6369, lng: -1.1398 },
  'england/smartwhip-coventry': { lat: 52.4068, lng: -1.5197 },
  'england/smartwhip-bradford': { lat: 53.796, lng: -1.7594 },
  'england/smartwhip-hull': { lat: 53.7457, lng: -0.3367 },
  'england/smartwhip-plymouth': { lat: 50.3755, lng: -4.1427 },
  'england/smartwhip-stoke-on-trent': { lat: 53.0027, lng: -2.1794 },
  'england/smartwhip-wolverhampton': { lat: 52.5862, lng: -2.1292 },
  'england/smartwhip-derby': { lat: 52.9225, lng: -1.4746 },
  'england/smartwhip-southampton': { lat: 50.9097, lng: -1.4044 },
  'england/smartwhip-portsmouth': { lat: 50.8198, lng: -1.088 },
  'england/smartwhip-reading': { lat: 51.4543, lng: -0.9781 },
  'england/smartwhip-milton-keynes': { lat: 52.0406, lng: -0.7594 },
  'england/smartwhip-northampton': { lat: 52.2405, lng: -0.9027 },
  'england/smartwhip-luton': { lat: 51.8787, lng: -0.42 },
  'england/smartwhip-swindon': { lat: 51.5558, lng: -1.7797 },
  'england/smartwhip-bournemouth': { lat: 50.7192, lng: -1.8808 },
  'england/smartwhip-brighton': { lat: 50.8229, lng: -0.1363 },
  'england/smartwhip-exeter': { lat: 50.7184, lng: -3.5339 },
  'england/smartwhip-cambridge': { lat: 52.2053, lng: 0.1218 },
  'england/smartwhip-oxford': { lat: 51.752, lng: -1.2577 },
  'england/smartwhip-york': { lat: 53.959, lng: -1.0815 },
  'england/smartwhip-blackpool': { lat: 53.8175, lng: -3.0357 },
  'england/smartwhip-bolton': { lat: 53.5781, lng: -2.4282 },
  'england/smartwhip-preston': { lat: 53.7632, lng: -2.7031 },
  'england/smartwhip-rochdale': { lat: 53.6152, lng: -2.1615 },
  'england/smartwhip-oldham': { lat: 53.5403, lng: -2.1185 },
  'england/smartwhip-sunderland': { lat: 54.9069, lng: -1.3838 },
  'england/smartwhip-middlesbrough': { lat: 54.574, lng: -1.235 },
  'england/smartwhip-warrington': { lat: 53.39, lng: -2.597 },
  'england/smartwhip-wigan': { lat: 53.545, lng: -2.632 },
  'england/smartwhip-huddersfield': { lat: 53.6458, lng: -1.7852 },
  'england/smartwhip-wakefield': { lat: 53.683, lng: -1.4977 },
  'england/smartwhip-doncaster': { lat: 53.5228, lng: -1.1285 },
  'england/smartwhip-rotherham': { lat: 53.4326, lng: -1.3635 },
  'england/smartwhip-norwich': { lat: 52.6309, lng: 1.2974 },
  'england/smartwhip-ipswich': { lat: 52.0567, lng: 1.1482 },
  'england/smartwhip-peterborough': { lat: 52.5695, lng: -0.2405 },
  'england/smartwhip-gloucester': { lat: 51.8642, lng: -2.2382 },
  'england/smartwhip-cheltenham': { lat: 51.8994, lng: -2.0783 },
  'england/smartwhip-worcester': { lat: 52.192, lng: -2.22 },
  'england/smartwhip-hereford': { lat: 52.0567, lng: -2.716 },
  // Scotland
  'scotland/smartwhip-glasgow': { lat: 55.8642, lng: -4.2518 },
  'scotland/smartwhip-edinburgh': { lat: 55.9533, lng: -3.1883 },
  'scotland/smartwhip-aberdeen': { lat: 57.1497, lng: -2.0943 },
  'scotland/smartwhip-dundee': { lat: 56.462, lng: -2.9707 },
  'scotland/smartwhip-inverness': { lat: 57.4778, lng: -4.2247 },
  'scotland/smartwhip-stirling': { lat: 56.1165, lng: -3.9369 },
  'scotland/smartwhip-perth': { lat: 56.395, lng: -3.4312 },
  'scotland/smartwhip-dunfermline': { lat: 56.0719, lng: -3.4595 },
  'scotland/smartwhip-paisley': { lat: 55.8456, lng: -4.425 },
  'scotland/smartwhip-east-kilbride': { lat: 55.768, lng: -4.1767 },
  'scotland/smartwhip-livingston': { lat: 55.8833, lng: -3.5167 },
  'scotland/smartwhip-cumbernauld': { lat: 55.946, lng: -3.995 },
  'scotland/smartwhip-hamilton': { lat: 55.7768, lng: -4.0397 },
  'scotland/smartwhip-motherwell': { lat: 55.7929, lng: -3.9918 },
  'scotland/smartwhip-coatbridge': { lat: 55.8651, lng: -4.0266 },
  'scotland/smartwhip-airdrie': { lat: 55.8615, lng: -3.9998 },
  'scotland/smartwhip-kirkcaldy': { lat: 56.1143, lng: -3.1627 },
  'scotland/smartwhip-falkirk': { lat: 56.0019, lng: -3.7839 },
  'scotland/smartwhip-ayr': { lat: 55.4628, lng: -4.629 },
  'scotland/smartwhip-kilmarnock': { lat: 55.6115, lng: -4.4963 },
  'scotland/smartwhip-greenock': { lat: 55.9456, lng: -4.7589 },
  'scotland/smartwhip-dumfries': { lat: 55.0706, lng: -3.6053 },
  'scotland/smartwhip-elgin': { lat: 57.649, lng: -3.3176 },
  'scotland/smartwhip-oban': { lat: 56.4156, lng: -5.4727 },
  'scotland/smartwhip-fort-william': { lat: 56.8198, lng: -5.1052 },
  'scotland/smartwhip-st-andrews': { lat: 56.3399, lng: -2.7967 },
  // Wales
  'wales/smartwhip-cardiff': { lat: 51.4816, lng: -3.1791 },
  'wales/smartwhip-swansea': { lat: 51.6214, lng: -3.9436 },
  'wales/smartwhip-newport': { lat: 51.5842, lng: -2.9977 },
  'wales/smartwhip-wrexham': { lat: 53.0468, lng: -2.9927 },
  'wales/smartwhip-merthyr-tydfil': { lat: 51.7455, lng: -3.3812 },
  'wales/smartwhip-barry': { lat: 51.4013, lng: -3.284 },
  'wales/smartwhip-bridgend': { lat: 51.504, lng: -3.5778 },
  'wales/smartwhip-neath': { lat: 51.6618, lng: -3.8073 },
  'wales/smartwhip-port-talbot': { lat: 51.5906, lng: -3.7997 },
  'wales/smartwhip-cwmbran': { lat: 51.6542, lng: -3.0 },
  'wales/smartwhip-caerphilly': { lat: 51.5786, lng: -3.2205 },
  'wales/smartwhip-bangor': { lat: 53.2274, lng: -4.1283 },
  'wales/smartwhip-aberystwyth': { lat: 52.4153, lng: -4.0829 },
  // Northern Ireland
  'northern-ireland/smartwhip-belfast': { lat: 54.5973, lng: -5.9301 },
  'northern-ireland/smartwhip-derry-londonderry': { lat: 54.9966, lng: -7.3086 },
  'northern-ireland/smartwhip-lisburn': { lat: 54.5167, lng: -6.05 },
  'northern-ireland/smartwhip-newry': { lat: 54.1754, lng: -6.3403 },
  'northern-ireland/smartwhip-armagh': { lat: 54.3503, lng: -6.6528 },
  'northern-ireland/smartwhip-craigavon': { lat: 54.4429, lng: -6.3889 },
  'northern-ireland/smartwhip-portadown': { lat: 54.4196, lng: -6.4456 },
  'northern-ireland/smartwhip-lurgan': { lat: 54.4647, lng: -6.3369 },
  'northern-ireland/smartwhip-newtownabbey': { lat: 54.6598, lng: -5.945 },
  'northern-ireland/smartwhip-castlereagh': { lat: 54.5748, lng: -5.8891 },
  'northern-ireland/smartwhip-bangor': { lat: 54.6537, lng: -5.6706 },
  'northern-ireland/smartwhip-ballymena': { lat: 54.862, lng: -6.277 },
  'northern-ireland/smartwhip-coleraine': { lat: 55.1328, lng: -6.6672 },
  'northern-ireland/smartwhip-antrim': { lat: 54.7189, lng: -6.2086 },
  'northern-ireland/smartwhip-larne': { lat: 54.8517, lng: -5.8239 },
  'northern-ireland/smartwhip-omagh': { lat: 54.5989, lng: -7.3014 },
  'northern-ireland/smartwhip-enniskillen': { lat: 54.3443, lng: -7.6325 },
}

/** Returns haversine distance in km between two coordinate pairs. */
function distanceKm(a: Coords, b: Coords): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}

/**
 * Returns the slugs of towns closest to the given slug within the same country's town list.
 * Requires `countrySlug` to correctly resolve coordinates for towns that share a name
 * across different countries (e.g. Bangor in Wales and Northern Ireland).
 * Falls back to the first `limit` towns if coordinates are missing.
 */
export function getNearbyByDistance(
  countrySlug: string,
  towns: { slug: string }[],
  currentSlug: string,
  limit: number
): string[] {
  const origin = TOWN_COORDS[`${countrySlug}/${currentSlug}`]
  if (!origin) {
    return towns.filter((t) => t.slug !== currentSlug).slice(0, limit).map((t) => t.slug)
  }
  return towns
    .filter((t) => t.slug !== currentSlug)
    .map((t) => {
      const coords = TOWN_COORDS[`${countrySlug}/${t.slug}`]
      return { slug: t.slug, dist: coords ? distanceKm(origin, coords) : Infinity }
    })
    .sort((a, b) => a.dist - b.dist)
    .slice(0, limit)
    .map((t) => t.slug)
}

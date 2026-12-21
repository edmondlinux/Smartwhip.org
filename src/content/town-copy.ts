import type { TownWithCountry } from '@/lib/towns'
import { PRICE_SINGLE, PRICE_CASE, CASE_SIZE } from '@/constants/product'

/**
 * Per-town copy variation.
 *
 * All 106 town pages are generated from one template, and Google has put every
 * one of them in "Discovered - currently not indexed" — the signature of a
 * near-duplicate set that isn't worth the crawl budget. Swapping a town name
 * into otherwise identical sentences does not make a page distinct.
 *
 * So each block below draws from its own pool, indexed by a different slice of
 * the slug hash. The pools vary sentence structure and emphasis, not just
 * nouns, and because the pools are independent the combinations multiply —
 * 6 × 5 × 5 × 4 openings alone, before the Wikipedia section and the nearby
 * town lists (which already differ per page) are taken into account.
 *
 * Selection is deterministic: the same town always renders the same copy, so
 * builds are reproducible and Google never sees a page change under it.
 */

// The salt is folded into the hashed string rather than used as the seed.
// Seeding with it left the salts correlated: two salts congruent modulo a
// pool's length always selected the same entry, so two pools of the same size
// moved in lockstep and the real number of distinct pages collapsed.
function hash(slug: string, salt: number): number {
  const input = `${slug}:${salt}`
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619) >>> 0
  }
  return h
}

function pick<T>(pool: readonly T[], slug: string, salt: number): T {
  return pool[hash(slug, salt) % pool.length]
}

type Build = (t: TownWithCountry) => string

const INTROS: readonly Build[] = [
  (t) =>
    `SmartWhip UK delivers genuine 640g N₂O cream chargers across ${t.name}, usually within thirty minutes of your order being confirmed. There is no account to create and no checkout to work through — send us a message on WhatsApp or Telegram, tell us your postcode, and a courier is on the way. Single cylinders are ${PRICE_SINGLE}; a case of ${CASE_SIZE} is ${PRICE_CASE}.`,
  (t) =>
    `Looking for SmartWhip in ${t.name}? We carry the full 640g range and run deliveries seven days a week, including weekends and bank holidays. Most ${t.name} addresses are reached inside thirty minutes. Order a single cylinder at ${PRICE_SINGLE} or a case of ${CASE_SIZE} at ${PRICE_CASE}, entirely over chat.`,
  (t) =>
    `Our ${t.name} delivery service covers the town centre and the surrounding postcodes, with genuine SmartWhip 640g cylinders held in stock rather than ordered in. Message us with what you need and where you are; we confirm availability immediately and dispatch straight away. ${PRICE_SINGLE} a cylinder, ${PRICE_CASE} for a case of ${CASE_SIZE}.`,
  (t) =>
    `If you need SmartWhip quickly in ${t.name}, this is the short version: message us, give a postcode, and expect delivery in under thirty minutes. We stock only the genuine 640g product — ${PRICE_SINGLE} per cylinder, ${PRICE_CASE} for a case of ${CASE_SIZE} — and we deliver in plain, unmarked packaging every day of the week.`,
  (t) =>
    `${t.name} is one of the areas we cover daily for SmartWhip 640g cream charger delivery. Professional kitchens, bars and home users all order the same way here: a message on WhatsApp or Telegram, a postcode, and a courier within the half hour. Cylinders are ${PRICE_SINGLE} each, or ${PRICE_CASE} for a case of ${CASE_SIZE}.`,
  (t) =>
    `We supply genuine SmartWhip 640g N₂O cream chargers throughout ${t.name} and the wider ${t.country} area. Ordering takes about a minute over chat — no sign-up, no minimum order, no waiting on a dispatch queue. Expect your cylinders inside thirty minutes, at ${PRICE_SINGLE} each or ${PRICE_CASE} for ${CASE_SIZE}.`,
]

const COVERAGE: readonly Build[] = [
  (t) =>
    `We cover ${t.name} town centre along with the residential areas and nearby postcodes around it. Whether you are ordering from the centre, an outlying suburb or a village just beyond, the target is the same: your SmartWhip 640g cylinder with you inside thirty minutes of confirmation.`,
  (t) =>
    `Delivery across ${t.name} runs from the centre outwards, taking in surrounding neighbourhoods and the postcodes that border them. Most runs complete well inside thirty minutes. If you are further out in ${t.country}, send your postcode and we will tell you straight away whether we can reach you today.`,
  (t) =>
    `Our couriers work ${t.name} and the postcodes immediately around it throughout the day. Central addresses are typically fastest, but outlying parts of ${t.name} are served on the same thirty-minute target. Unsure about your street? Message the postcode and we will confirm before you commit to anything.`,
  (t) =>
    `${t.name} sits inside our daily delivery zone, as do the residential areas and neighbouring postcodes that surround it. We are steadily widening coverage across ${t.country}, so even if an address sat outside the zone previously it is worth asking again.`,
  (t) =>
    `Coverage in ${t.name} extends across the centre, the suburbs and the nearby postcodes on either side. We run seven days a week, so a Sunday order is handled exactly like a Tuesday one. Send a postcode on WhatsApp or Telegram for an instant answer on timing.`,
]

const WHY_INTROS: readonly Build[] = [
  (t) => `What ${t.name} customers get from ordering with us:`,
  (t) => `A few reasons ${t.name} customers come back:`,
  (t) => `What makes our ${t.name} service different:`,
  (t) => `Why order SmartWhip in ${t.name} from us:`,
  (t) => `What to expect when you order in ${t.name}:`,
]

const PRODUCT_INTROS: readonly Build[] = [
  (t) =>
    `Every order delivered in ${t.name} is the genuine SmartWhip 640g cylinder — the professional-grade product, not a repackaged alternative. Here is exactly what you can order.`,
  (t) =>
    `There is one product on this page and one only: the SmartWhip 640g N₂O cream charger. This is what arrives at your door in ${t.name}.`,
  (t) =>
    `We keep the range deliberately simple. Genuine SmartWhip 640g cylinders, sold singly or by the case, delivered across ${t.name}.`,
  (t) =>
    `Each ${t.name} delivery contains authentic SmartWhip 640g cylinders, sealed and unopened. Choose a single unit or a full case.`,
]

const CLOSERS: readonly Build[] = [
  (t) => `Ready to order in ${t.name}?`,
  (t) => `Need SmartWhip in ${t.name} today?`,
  (t) => `Get SmartWhip delivered in ${t.name}`,
  (t) => `Order SmartWhip for delivery in ${t.name}`,
]

export interface TownCopy {
  intro: string
  coverage: string
  whyIntro: string
  productIntro: string
  closer: string
}

export function getTownCopy(town: TownWithCountry): TownCopy {
  const s = town.slug
  return {
    intro: pick(INTROS, s, 7).call(null, town),
    coverage: pick(COVERAGE, s, 1361).call(null, town),
    whyIntro: pick(WHY_INTROS, s, 92821).call(null, town),
    productIntro: pick(PRODUCT_INTROS, s, 5503).call(null, town),
    closer: pick(CLOSERS, s, 40503).call(null, town),
  }
}

/**
 * Feature cards.
 *
 * The template shipped the same six cards on all 106 pages. Here a pool of ten
 * is drawn from, and both the selection and the order vary per town, so no two
 * pages present the same block of supporting copy in the same sequence.
 */
const FEATURE_POOL: readonly ((t: TownWithCountry) => {
  title: string
  desc: string
})[] = [
  (t) => ({
    title: 'Under 30-minute delivery',
    desc: `We aim to reach most parts of ${t.name} within thirty minutes of your order being confirmed.`,
  }),
  (t) => ({
    title: 'Genuine SmartWhip 640g',
    desc: `Every ${t.name} order contains authentic, sealed SmartWhip cylinders — the professional-grade N₂O product, never a substitute brand.`,
  }),
  () => ({
    title: 'Ordering over chat',
    desc: 'No account, no checkout form, no card details on a website. Message us on WhatsApp or Telegram and we handle the rest.',
  }),
  (t) => ({
    title: 'Open seven days',
    desc: `We run every day across ${t.name}, weekends and bank holidays included, on the same delivery target.`,
  }),
  () => ({
    title: 'Discreet packaging',
    desc: 'Orders arrive in plain, unmarked packaging. Nothing on the outside identifies the contents or the sender.',
  }),
  (t) => ({
    title: 'No minimum order',
    desc: `One cylinder or a full case — we deliver either to ${t.name} with no minimum spend and no small-order surcharge.`,
  }),
  (t) => ({
    title: 'Stock held, not ordered in',
    desc: `${t.name} orders ship from cylinders already in stock, which is what makes a sub-30-minute target realistic rather than aspirational.`,
  }),
  () => ({
    title: 'Trade and bulk welcome',
    desc: 'Cafés, bars, restaurants and caterers order on the same channels. Ask about case pricing if you order regularly.',
  }),
  (t) => ({
    title: 'Postcode checked before you pay',
    desc: `Send your ${t.name} postcode first and we will confirm coverage and timing before you commit to anything.`,
  }),
  () => ({
    title: 'Regulator-compatible valve',
    desc: 'The 640g cylinder uses a standard M11 valve, so it fits the pressure regulators and dispensers you already own.',
  }),
]

export function getTownFeatures(town: TownWithCountry) {
  // Deterministic shuffle, then take six.
  const ranked = FEATURE_POOL.map((build, i) => ({
    build,
    key: hash(`${town.slug}#feature${i}`, 7717),
  }))
    .sort((a, b) => a.key - b.key)
    .slice(0, 6)
  return ranked.map(({ build }) => build(town))
}

/** Opening question of the FAQ block, varied so the section does not begin
 *  identically on every page. */
const FAQ_OPENERS: readonly ((t: TownWithCountry) => {
  q: string
  a: string
})[] = [
  (t) => ({
    q: `Do you deliver SmartWhip to all of ${t.name}?`,
    a: `We cover ${t.name} town centre plus the residential and commercial postcodes around it. A few outlying addresses fall outside the daily route, so send your postcode on WhatsApp or Telegram and we will confirm before you order.`,
  }),
  (t) => ({
    q: `Where in ${t.name} do you deliver SmartWhip?`,
    a: `Our couriers cover ${t.name} and the surrounding area in ${t.country}, including most residential and commercial postcodes. Message us with your postcode to confirm coverage before ordering.`,
  }),
  (t) => ({
    q: `Which ${t.name} postcodes can you reach?`,
    a: `Most of them. We run ${t.name} centre and the surrounding postcodes daily, and we are still widening the zone across ${t.country}. The fastest way to check your street is to send the postcode over chat — the answer comes back in seconds.`,
  }),
]

export function getFaqOpener(town: TownWithCountry) {
  return pick(FAQ_OPENERS, town.slug, 60013).call(null, town)
}

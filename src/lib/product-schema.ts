/**
 * Shared builders for the Product / Offer structured data.
 *
 * Both the home page and the 106 town pages used to hand-roll their own offer
 * objects, which is how they drifted apart and how Search Console ended up
 * reporting different errors on each. Everything offer-shaped is built here so
 * a fix lands everywhere at once.
 *
 * Google requirements covered:
 *   Product snippets   name, image, offers (with price + priceCurrency)
 *   Merchant listings  the above plus hasMerchantReturnPolicy and
 *                      shippingDetails on every Offer
 */

import { BUY_OPTIONS, PRICE_SINGLE, PRICE_CASE } from '@/constants/product'
import { SITE_URL } from '@/configs/app.config'

const GBP = 'GBP'

/** Strip the currency symbol — schema.org wants a bare number. */
const amount = (price: string) => price.replace('£', '')

/**
 * Replacement policy.
 *
 * Faulty product is replaced free of charge and the customer keeps the
 * original — there is nothing to send back. schema.org has no return method
 * meaning "keep it", and the three it does define (ReturnByMail, ReturnInStore,
 * ReturnAtKiosk) would all misstate the policy, so `returnMethod` is
 * deliberately omitted rather than filled with the closest wrong answer. It is
 * recommended, not required. `refundType: ExchangeRefund` is what carries the
 * "replacement, not money back" meaning.
 */
export const merchantReturnPolicy = {
  '@type': 'MerchantReturnPolicy',
  '@id': `${SITE_URL}/#returnpolicy`,
  applicableCountry: 'GB',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 14,
  returnFees: 'https://schema.org/FreeReturn',
  refundType: 'https://schema.org/ExchangeRefund',
} as const

/**
 * Delivery. The listed prices are delivered prices — the site states no
 * delivery surcharge and no minimum order — so the shipping rate is zero.
 * Handling and transit are 0 days because delivery is same-day, typically
 * inside 30 minutes; schema.org has no sub-day unit for these fields, and
 * the 15-30 minute figure is carried by `deliveryLeadTime` on each Offer.
 */
export const shippingDetails = {
  '@type': 'OfferShippingDetails',
  '@id': `${SITE_URL}/#shipping`,
  shippingRate: {
    '@type': 'MonetaryAmount',
    value: 0,
    currency: GBP,
  },
  shippingDestination: {
    '@type': 'DefinedRegion',
    addressCountry: 'GB',
  },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: {
      '@type': 'QuantitativeValue',
      minValue: 0,
      maxValue: 0,
      unitCode: 'DAY',
    },
    transitTime: {
      '@type': 'QuantitativeValue',
      minValue: 0,
      maxValue: 0,
      unitCode: 'DAY',
    },
  },
} as const

/**
 * Offers carrying a `priceValidUntil` in the past are flagged as stale, so it
 * is computed rather than hard-coded. Town pages revalidate daily, which keeps
 * it rolling forward without a redeploy.
 */
function priceValidUntil(): string {
  const d = new Date()
  d.setFullYear(d.getFullYear() + 1)
  return d.toISOString().split('T')[0]
}

interface OfferContext {
  /** @id of the selling Organization or LocalBusiness. */
  sellerId: string
  /** Canonical URL of the page the offer appears on. */
  url: string
  /** Optional city for a town page; omitted on the home page. */
  cityName?: string
}

export function buildOffers(ctx: OfferContext) {
  return BUY_OPTIONS.map((opt) => ({
    '@type': 'Offer',
    name: opt.title,
    url: ctx.url,
    price: amount(opt.price),
    priceCurrency: GBP,
    priceValidUntil: priceValidUntil(),
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    image: `${SITE_URL}${opt.image.src}`,
    sku: opt.id === 'case' ? 'SW-640G-X6' : 'SW-640G',
    seller: { '@id': ctx.sellerId },
    hasMerchantReturnPolicy: merchantReturnPolicy,
    shippingDetails,
    ...(ctx.cityName
      ? { areaServed: { '@type': 'City', name: ctx.cityName } }
      : {
          areaServed: { '@type': 'Country', name: 'United Kingdom' },
          eligibleRegion: { '@type': 'Country', name: 'United Kingdom' },
        }),
    deliveryLeadTime: {
      '@type': 'QuantitativeValue',
      minValue: 15,
      maxValue: 30,
      unitCode: 'MIN',
    },
  }))
}

/** AggregateOffer spanning both buyable forms, with each concrete Offer nested. */
export function buildAggregateOffer(ctx: OfferContext) {
  return {
    '@type': 'AggregateOffer',
    priceCurrency: GBP,
    lowPrice: amount(PRICE_SINGLE),
    highPrice: amount(PRICE_CASE),
    offerCount: BUY_OPTIONS.length,
    availability: 'https://schema.org/InStock',
    seller: { '@id': ctx.sellerId },
    offers: buildOffers(ctx),
  }
}

/** Every product image, absolute, for the Product `image` field. */
export function productImages(heroSrc: string) {
  return [
    `${SITE_URL}${heroSrc}`,
    ...BUY_OPTIONS.map((o) => `${SITE_URL}${o.image.src}`),
  ]
}

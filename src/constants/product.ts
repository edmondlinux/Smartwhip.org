/**
 * SmartWhip 640g N₂O cream chargers — the single product this site sells.
 *
 * Image selection note: public/images/product/ also contains assets that are
 * NOT used here on purpose —
 *   • smartwhip_cream_charger.png      carries a "Cream Chargers Warehouse" watermark
 *   • smartwhip_detail-description.jpg is an "Alizee Gas" supplier spec sheet
 *   • 2-smartwhip-and-nozzles-615g.jpg carries another seller's "FREE" promo tag
 *   • smartwhip_24pcs / _50 / _smarller-24pcs are the 8g charger boxes, a
 *     different SKU from the 640g cylinder sold here
 * Putting another retailer's branding on our own product pages is both an
 * obvious trust problem and a trademark one, so those stay out of the bundle.
 */

export const PRICE_SINGLE = '£30'
export const PRICE_CASE = '£130'
export const CASE_SIZE = 6

export interface ProductImage {
  src: string
  /** Intrinsic dimensions, so next/image can reserve space without a layout shift. */
  width: number
  height: number
  alt: string
}

/** Lead product shot — used in the town page hero. */
export const HERO_SHOT: ProductImage = {
  src: '/images/product/smartwhip-stacked-display-img.png',
  width: 448,
  height: 346,
  alt: 'A display stack of twelve blue SmartWhip 640g nitrous oxide cream charger cylinders',
}

/** The two things a customer can actually buy, with the imagery for each. */
export const BUY_OPTIONS = [
  {
    id: 'single',
    title: 'Single SmartWhip 640g Cylinder',
    price: PRICE_SINGLE,
    unit: 'per cylinder',
    blurb:
      'One 640g SmartWhip Silver cylinder — roughly 80 standard 8g chargers’ worth of N₂O, with a regulator-ready M11 valve.',
    image: {
      src: '/images/product/smartwhip-single.png',
      width: 800,
      height: 800,
      alt: 'A single blue SmartWhip Silver 640g nitrous oxide cream charger cylinder',
    } satisfies ProductImage,
  },
  {
    id: 'case',
    title: `Case of ${CASE_SIZE} SmartWhip 640g`,
    price: PRICE_CASE,
    unit: `for ${CASE_SIZE} cylinders`,
    blurb:
      'A full case of six 640g cylinders at a lower per-unit price — the usual choice for cafés, bars, caterers and regular users.',
    image: {
      src: '/images/product/6-smartwhip-cans-640g.jpg',
      width: 1000,
      height: 1000,
      alt: 'Six blue SmartWhip Silver 640g nitrous oxide cream charger cylinders arranged together as a case',
    } satisfies ProductImage,
  },
] as const

/** Supporting imagery used further down the page. */
export const KIT_SHOT: ProductImage = {
  src: '/images/product/smartwhip-and-dispenser.jpg',
  width: 1189,
  height: 1350,
  alt: 'A SmartWhip 640g cylinder with pressure regulator, hose, cream dispenser and nozzle accessories laid out',
}

export const RESULT_SHOT: ProductImage = {
  src: '/images/product/cake-made-with-smartwhip.jpg',
  width: 460,
  height: 460,
  alt: 'A swirl of freshly whipped cream dispensed using a SmartWhip cream charger',
}

export const STOCK_SHOT: ProductImage = {
  src: '/images/product/pallet/smartwhip_24.jpg',
  width: 1122,
  height: 1402,
  alt: 'A strapped warehouse pallet of boxed SmartWhip cylinders carrying UN 1070 nitrous oxide transport labels',
}

/** Technical facts printed on the cylinder itself — safe to state, and they
 *  give the product sections something concrete to say. */
export const SPECS = [
  { label: 'Net gas weight', value: '640g N₂O' },
  { label: 'Equivalent to', value: '~80 standard 8g chargers' },
  { label: 'Valve', value: 'M11, regulator compatible' },
  { label: 'Test pressure', value: '165 bar' },
  { label: 'Cylinder', value: '100% recyclable steel' },
  { label: 'UN classification', value: 'UN 1070 — nitrous oxide' },
] as const

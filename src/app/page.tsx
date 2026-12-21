import { JSX } from 'react'
import dynamic from 'next/dynamic'
import type { Metadata } from 'next'
import { fetchCheckoutLinks } from '@/lib/linkmanager'

// components
import Stack from '@mui/material/Stack'
import PageLoader from '@/components/section-loader'
import HomeHero from './_components/home-hero'

const HomeMotivation = dynamic(
  () => import('./_components/home-our-motivation'),
  {
    loading: () => <PageLoader />,
  }
)
const HomeServices = dynamic(() => import('./_components//home-services'), {
  loading: () => <PageLoader />,
})
const HomeBrands = dynamic(() => import('./_components/home-brands'), {
  loading: () => <PageLoader />,
})
const HomeTowns = dynamic(() => import('./_components/home-towns'), {
  loading: () => <PageLoader />,
})
const HomeCTA = dynamic(() => import('./_components/home-cta'), {
  loading: () => <PageLoader />,
})
const HomeContact = dynamic(() => import('./_components/home-contact'), {
  loading: () => <PageLoader />,
})

import { SITE_URL } from '@/configs/app.config'
import {
  BUY_OPTIONS,
  HERO_SHOT,
  PRICE_SINGLE,
  PRICE_CASE,
} from '@/constants/product'

const PAGE_URL = SITE_URL
const SITE_NAME = 'SMARTWHIP UK'
const TITLE = 'BUY SMARTWHIP | SMART WHIP - SMARTWHIP UK - Fast Delivery'
const DESCRIPTION =
  'Need Smartwhip fast? Order now via WhatsApp or Telegram and get delivery to your postcode in under 30 minutes. Prices from just £30 each or £130 per case.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'SmartWhip UK',
    'Buy Smartwhip online',
    'Smartwhip 640g',
    'Fastgas cylinders',
    'Cream Deluxe chargers',
    'Nitrous Oxide UK',
    'Cream chargers near me',
    'Smartwhip wholesale',
    'Fastgas UK',
    'Cream Deluxe UK',
    'smart whip',
    'smartwhip',
    'smartwhip wholesale',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

const buildProductJsonLd = (whatsappUrl: string, telegramUrl: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}/#organization`,
      name: SITE_NAME,
      url: PAGE_URL,
      description: DESCRIPTION,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        availableLanguage: 'English',
        areaServed: 'GB',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${PAGE_URL}/#website`,
      url: PAGE_URL,
      name: SITE_NAME,
      publisher: {
        '@id': `${PAGE_URL}/#organization`,
      },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}/#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { '@id': `${PAGE_URL}/#website` },
      about: { '@id': `${PAGE_URL}/#organization` },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Product',
      '@id': `${PAGE_URL}/#product`,
      name: 'SmartWhip 640g N₂O Cream Charger',
      description:
        'Need Smartwhip fast? Order now via WhatsApp or Telegram and get delivery to your postcode in under 30 minutes. Prices from just £30 each or £130 per case.',
      brand: {
        '@type': 'Brand',
        name: 'SmartWhip',
      },
      sku: 'SW-640G',
      mpn: 'SW640',
      category: 'Cream Chargers / N₂O Cylinders',
      audience: {
        '@type': 'Audience',
        geographicArea: {
          '@type': 'Country',
          name: 'United Kingdom',
        },
      },
      // Google rejects an Offer that names a currency but no amount, and a
      // rejected offer disqualifies the whole Product rich result. The product
      // sells in two forms, so this is an AggregateOffer spanning both, with a
      // concrete Offer (carrying its own price) for each.
      image: [
        `${PAGE_URL}${HERO_SHOT.src}`,
        ...BUY_OPTIONS.map((o) => `${PAGE_URL}${o.image.src}`),
      ],
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'GBP',
        lowPrice: PRICE_SINGLE.replace('£', ''),
        highPrice: PRICE_CASE.replace('£', ''),
        offerCount: BUY_OPTIONS.length,
        availability: 'https://schema.org/InStock',
        seller: { '@id': `${PAGE_URL}/#organization` },
        areaServed: {
          '@type': 'Country',
          name: 'United Kingdom',
        },
        offers: BUY_OPTIONS.map((opt) => ({
          '@type': 'Offer',
          name: opt.title,
          price: opt.price.replace('£', ''),
          priceCurrency: 'GBP',
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          image: `${PAGE_URL}${opt.image.src}`,
          sku: opt.id === 'case' ? 'SW-640G-X6' : 'SW-640G',
          seller: { '@id': `${PAGE_URL}/#organization` },
          deliveryLeadTime: {
            '@type': 'QuantitativeValue',
            minValue: 15,
            maxValue: 30,
            unitCode: 'MIN',
          },
        })),
      },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}/#service`,
      name: 'SmartWhip Fast Delivery Service',
      serviceType: 'Cream Charger Delivery',
      provider: {
        '@id': `${PAGE_URL}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      availableChannel: [
        {
          '@type': 'ServiceChannel',
          name: 'WhatsApp',
          serviceUrl: whatsappUrl,
        },
        {
          '@type': 'ServiceChannel',
          name: 'Telegram',
          serviceUrl: telegramUrl,
        },
      ],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
      },
    },
  ],
})

const HomePage = async (): Promise<JSX.Element> => {
  const { whatsappUrl, telegramUrl } = await fetchCheckoutLinks()
  const productJsonLd = buildProductJsonLd(whatsappUrl, telegramUrl)
  return (
    <>
      {/* Plain <script>, not next/script -- see the town page for why. */}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Stack direction='column'>
        <HomeHero />
        <HomeBrands />
        <HomeCTA />
        <HomeTowns />
        <HomeMotivation />
        <HomeServices />
        <HomeContact />
      </Stack>
    </>
  )
}

export default HomePage

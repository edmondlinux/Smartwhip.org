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
import { HERO_SHOT } from '@/constants/product'
import { buildAggregateOffer, productImages } from '@/lib/product-schema'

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
      // `audience` previously held an Audience with a geographicArea, which
      // Search Console rejected as "Invalid object type for field audience" --
      // for Product, Google expects a PeopleAudience (age/gender targeting).
      // The geographic targeting it was trying to express is already carried
      // by areaServed and eligibleRegion on each Offer, so it is dropped.
      image: productImages(HERO_SHOT.src),
      offers: buildAggregateOffer({
        sellerId: `${PAGE_URL}/#organization`,
        url: PAGE_URL,
      }),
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

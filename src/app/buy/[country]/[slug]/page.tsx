import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import Image from 'next/image'

import {
  getAllTowns,
  getTown,
  getDynamicTown,
  getNearbyTowns,
  getMoreTowns,
  getCrossTowns,
  COUNTRIES,
  type TownWithCountry,
} from '@/lib/towns'
import { getWikiSummary } from '@/lib/wikipedia'
import {
  buildWhatsAppOrderUrl,
  buildTelegramOrderUrl,
} from '@/configs/contact.config'
import { fetchCheckoutLinks } from '@/lib/linkmanager'
import { SITE_URL } from '@/configs/app.config'
import {
  BUY_OPTIONS,
  HERO_SHOT,
  KIT_SHOT,
  RESULT_SHOT,
  STOCK_SHOT,
  SPECS,
  PRICE_SINGLE,
  PRICE_CASE,
  CASE_SIZE,
} from '@/constants/product'
import { buildAggregateOffer, productImages } from '@/lib/product-schema'
import { getTownCopy, getTownFeatures, getFaqOpener } from '@/content/town-copy'

export const dynamicParams = true

interface Props {
  params: Promise<{ country: string; slug: string }>
}

export async function generateStaticParams() {
  const towns = getAllTowns()
  return towns.map((town) => ({
    country: town.countrySlug,
    slug: town.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params
  const town = getTown(country, slug) ?? getDynamicTown(country, slug)

  // "Buy SmartWhip {town}" keeps the commercial-intent verb on the front while
  // still leading with the exact phrase people search ("smartwhip {town}").
  // The old title was "Buy SmartWhip IN {town} | Fast Delivery | SmartWhip UK",
  // where the "in" broke the exact match and the trailing brand earned nothing.
  // "same day" is this site's best performing modifier anywhere (pos ~2.2,
  // 33% CTR) and "cream charger" covers a ~1,500-impression cluster the site
  // had no presence in.
  const title = `Buy SmartWhip ${town.name} | Same Day Cream Charger Delivery`

  const descriptions = [
    `Order SmartWhip 640g N₂O cream chargers in ${town.name}, ${town.country}. Fast delivery under 30 minutes via WhatsApp or Telegram — no account needed. Genuine SmartWhip, discreet packaging, 7 days a week.`,

    `Get SmartWhip 640g N₂O cream chargers delivered to ${town.name}, ${town.country} in under 30 minutes. Order via WhatsApp or Telegram — no account required. Authentic product, discreet packaging, available 7 days a week.`,

    `SmartWhip 640g N₂O cream chargers in ${town.name}, ${town.country}. Order on WhatsApp or Telegram for fast delivery in under 30 minutes. No account needed, genuine SmartWhip, discreet and reliable.`,

    `Need SmartWhip 640g cream chargers in ${town.name}, ${town.country}? We deliver in under 30 minutes via WhatsApp or Telegram. No account required — just message us. Authentic SmartWhip, discreet packaging, 7 days a week.`,

    `Buy SmartWhip 640g N₂O cream chargers in ${town.name}, ${town.country} with delivery in under 30 minutes. Reach us on WhatsApp or Telegram — no account needed. 100% genuine, discreetly packaged, available every day.`,

    `SmartWhip 640g N₂O chargers delivered fast in ${town.name}, ${town.country}. Message us on WhatsApp or Telegram for 30-minute delivery — no account required. Real SmartWhip, discreet packaging, 7 days a week.`,

    `Need SmartWhip Fast? Buy Smartwhip in ${town.name}, ${town.country} via WhatsApp or Telegram. Fast delivery in under 25 minutes. Fast response, discreet packaging`,

    // New descriptions added below
    `Fast SmartWhip 640g delivery to ${town.name}, ${town.country}. Order via WhatsApp or Telegram and receive your N₂O cream chargers in under 30 minutes. No account needed, genuine product with discreet packaging.`,

    `Looking for SmartWhip in ${town.name}, ${town.country}? Get 640g N₂O cream chargers delivered in under 30 minutes. Simple ordering on WhatsApp or Telegram — no signup required. Authentic and discreet.`,

    `Instant access to SmartWhip 640g N₂O chargers in ${town.name}, ${town.country}. Message us on WhatsApp or Telegram for delivery under 30 minutes. Genuine SmartWhip, fully discreet, 7 days a week.`,

    `SmartWhip 640g cream chargers now available in ${town.name}, ${town.country} with ultra-fast delivery. Order through WhatsApp or Telegram — no account needed. Real product, discreet packaging, daily service.`,

    `Get your SmartWhip 640g N₂O cylinders delivered to ${town.name}, ${town.country} in under 30 minutes. Easy ordering via WhatsApp or Telegram. No account required — genuine, discreet, and reliable every day.`,
  ]

  const slugHash = slug
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const description = descriptions[slugHash % descriptions.length]

  // NOTE: Google has ignored <meta name="keywords"> since 2009. This list is
  // kept short and honest for the minor engines that still read it -- the real
  // targeting lives in the title, the H1 and the section headings below.
  const keywords = [
    `SmartWhip ${town.name}`,
    `SmartWhip near me ${town.name}`,
    `cream chargers ${town.name}`,
    `cream charger delivery ${town.name}`,
    `SmartWhip same day delivery ${town.name}`,
    `nitrous oxide cream chargers ${town.name}`,
    `buy SmartWhip ${town.name}`,
    `SmartWhip 640g ${town.name}`,
  ]

  const pageUrl = `${SITE_URL}/buy/${town.countrySlug}/${slug}`

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'SmartWhip UK',
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
}

const UK_N2O_STATS = [
  {
    label: 'Legal Status',
    value: 'Class C Drug (UK)',
    detail:
      'Nitrous oxide was reclassified as a Class C controlled drug in England, Scotland and Wales under the Misuse of Drugs Act 1971 effective November 2023.',
  },
  {
    label: 'Possession Penalty',
    value: 'Up to 2 years',
    detail:
      'Personal possession of nitrous oxide carries a maximum custodial sentence of 2 years, a fine, or both. Supply carries up to 14 years.',
  },
  {
    label: 'Annual Prevalence',
    value: '~2.4% adults (England & Wales)',
    detail:
      'According to the Crime Survey for England and Wales (CSEW 2023/24), approximately 2.4% of adults aged 16–59 reported using nitrous oxide in the past year.',
  },
  {
    label: 'Hospital Incidents',
    value: '456 recorded (2022–23)',
    detail:
      'NHS hospital admissions with nitrous oxide as a factor reached 456 in 2022–23, with spinal cord and peripheral nerve injuries linked to heavy, long-term misuse.',
  },
  {
    label: 'Fatalities',
    value: '26 deaths (2019–2023)',
    detail:
      'The Office for National Statistics recorded 26 deaths in England and Wales between 2019 and 2023 where nitrous oxide was mentioned on the death certificate.',
  },
  {
    label: 'Police Seizures',
    value: 'Rising year-on-year',
    detail:
      'Following reclassification, police forces across England and Wales have significantly increased seizures of nitrous oxide canisters, particularly from public spaces and street dealers.',
  },
]

function WikiContent({
  extract,
  fullContent,
}: {
  extract: string
  fullContent?: string
}) {
  const paragraphs = fullContent ? fullContent.split('\n\n') : [extract]
  return (
    <>
      {paragraphs.map((p, i) => {
        if (p.startsWith('**') && p.includes(':**')) {
          const colonIdx = p.indexOf(':**')
          const heading = p.slice(2, colonIdx)
          const body = p.slice(colonIdx + 3).trim()
          return (
            <Box key={i} sx={{ mb: 3 }}>
              <Typography
                variant='h4'
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: 16, md: 19 },
                  mb: 1,
                  color: 'text.primary',
                }}
              >
                {heading}
              </Typography>
              <Typography
                sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85 }}
              >
                {body}
              </Typography>
            </Box>
          )
        }
        return (
          <Typography
            key={i}
            sx={{
              fontSize: 15,
              color: 'text.secondary',
              lineHeight: 1.85,
              mb: 2,
            }}
          >
            {p}
          </Typography>
        )
      })}
    </>
  )
}

function getTownFAQs(town: TownWithCountry) {
  return [
    getFaqOpener(town),
    {
      q: `How quickly can I get SmartWhip delivered to ${town.name}?`,
      a: `Our target delivery time to ${town.name} is under 30 minutes from order confirmation. Actual times depend on traffic and courier availability, but we aim to be as fast as possible. We operate 7 days a week including weekends and bank holidays.`,
    },
    {
      q: `How do I order SmartWhip in ${town.name}?`,
      a: `Ordering SmartWhip in ${town.name} is simple — tap the WhatsApp or Telegram button on this page. Tell us what you need and your delivery address. We'll confirm availability and pricing within minutes. No account or checkout form required.`,
    },
    {
      q: `Is SmartWhip available for same-day delivery in ${town.name}?`,
      a: `Yes. All our ${town.name} deliveries are same-day and typically arrive in under 30 minutes. We don't offer scheduled deliveries — just message us when you're ready and we'll dispatch immediately.`,
    },
    {
      q: `What SmartWhip products are available in ${town.name}?`,
      a: `We supply one product in ${town.name}: the genuine SmartWhip 640g N₂O cream charger. Each cylinder holds 640 grams of food-grade nitrous oxide, roughly equivalent to 80 standard 8g chargers, on a regulator-compatible M11 valve. Buy a single cylinder for ${PRICE_SINGLE} or a case of ${CASE_SIZE} for ${PRICE_CASE}.`,
    },
    {
      q: `How much does SmartWhip cost in ${town.name}?`,
      a: `A single 640g SmartWhip cylinder is ${PRICE_SINGLE} delivered in ${town.name}. A case of ${CASE_SIZE} cylinders is ${PRICE_CASE}, which works out cheaper per cylinder and is what most regular and trade customers order. There is no minimum order and no delivery surcharge within our ${town.name} coverage area.`,
    },
    {
      q: `What if my SmartWhip arrives faulty in ${town.name}?`,
      a: `Tell us within 14 days and we will send a replacement free of charge. You do not need to send the original cylinder back to us and there is no return postage to pay — just message us on WhatsApp or Telegram and we will sort it.`,
    },
    {
      q: `Do you charge for delivery in ${town.name}?`,
      a: `No. ${PRICE_SINGLE} per cylinder and ${PRICE_CASE} for a case of ${CASE_SIZE} are the delivered prices in ${town.name}. There is no delivery charge, no minimum order and no small-order surcharge inside our coverage area.`,
    },
    {
      q: `Is the SmartWhip sold in ${town.name} genuine?`,
      a: `Yes. We stock sealed, boxed SmartWhip cylinders carrying the UN 1070 nitrous oxide transport labelling, and we do not substitute other brands. What is pictured on this page is what arrives in ${town.name}.`,
    },
  ]
}

function buildTownJsonLd(
  town: TownWithCountry,
  pageUrl: string,
  whatsappUrl: string,
  telegramUrl: string,
  faqs: { q: string; a: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      // A top-level Product node. The page already described the product, but
      // only nested inside hasOfferCatalog.itemListElement.itemOffered, which
      // describes a catalogue entry rather than declaring the page's subject --
      // Google will not build a Product rich result out of that nesting.
      {
        '@type': 'Product',
        '@id': `${pageUrl}/#product`,
        name: `SmartWhip 640g N₂O Cream Charger — ${town.name}`,
        description: `Genuine SmartWhip 640g nitrous oxide cream chargers delivered across ${town.name}, ${town.country}, usually within 30 minutes. ${PRICE_SINGLE} per cylinder or ${PRICE_CASE} for a case of ${CASE_SIZE}.`,
        sku: 'SW-640G',
        mpn: 'SW640',
        category: 'Cream Chargers / N₂O Cylinders',
        brand: { '@type': 'Brand', name: 'SmartWhip' },
        image: productImages(HERO_SHOT.src),
        offers: buildAggregateOffer({
          sellerId: `${pageUrl}/#localbusiness`,
          url: pageUrl,
          cityName: town.name,
        }),
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${pageUrl}/#localbusiness`,
        name: `SmartWhip UK — ${town.name}`,
        description: `Fast SmartWhip 640g N₂O cream charger delivery in ${town.name}, ${town.country}. Order via WhatsApp or Telegram for under-30-minute delivery, 7 days a week.`,
        url: pageUrl,
        telephone: '',
        areaServed: [
          {
            '@type': 'City',
            name: town.name,
            containedInPlace: {
              '@type': 'Country',
              name: 'United Kingdom',
            },
          },
        ],
        image: productImages(HERO_SHOT.src),
        // hasOfferCatalog removed. Its itemOffered entries were bare Products
        // with no offers/review/aggregateRating, which is exactly what Search
        // Console reported as "Either offers, review, or aggregateRating
        // should be specified" x2 -- one per buy option. The catalogue only
        // duplicated what the top-level Product above already states, so it was
        // pure extra surface for validation errors.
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
        openingHoursSpecification: {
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
        priceRange: '££',
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}/#faqpage`,
        mainEntity: faqs.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: a,
          },
        })),
      },
    ],
  }
}

export default async function TownPage({ params }: Props) {
  const { country, slug } = await params

  const staticTown = getTown(country, slug)
  const town: TownWithCountry = staticTown ?? getDynamicTown(country, slug)

  const nearby = getNearbyTowns(town.countrySlug, slug, 6)
  const moreTowns = getMoreTowns(town.countrySlug, slug, 6, 20)
  const crossTowns = getCrossTowns(town.countrySlug, 9)

  const [wiki, checkoutLinks] = await Promise.all([
    getWikiSummary(town.name),
    fetchCheckoutLinks(),
  ])

  const whatsappUrl = buildWhatsAppOrderUrl(
    town.name,
    checkoutLinks.whatsappUrl
  )
  const telegramUrl = buildTelegramOrderUrl(
    town.name,
    checkoutLinks.telegramUrl
  )

  const countryTowns = Object.entries(COUNTRIES)
    .filter(([k]) => k !== town.countrySlug)
    .map(([k, v]) => ({ slug: k, label: v.label }))

  const pageUrl = `${SITE_URL}/buy/${town.countrySlug}/${slug}`
  const faqs = getTownFAQs(town)
  // Deterministic per-town prose. See src/content/town-copy.ts for why these
  // pages cannot all share one set of sentences.
  const copy = getTownCopy(town)
  const features = getTownFeatures(town)
  const townJsonLd = buildTownJsonLd(
    town,
    pageUrl,
    whatsappUrl,
    telegramUrl,
    faqs
  )

  return (
    <Box sx={{ minHeight: '100vh', pb: 0 }}>
      {/* Plain <script>, not next/script: the default afterInteractive
          strategy injects client-side, so this markup was absent from the
          server-rendered HTML entirely. */}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(townJsonLd) }}
      />

      {/* ── Hero ── */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #087ae7 0%, #0550a0 100%)',
          color: '#fff',
          pt: { xs: 14, md: 18 },
          pb: { xs: 10, md: 14 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth='lg'>
          <Grid
            container
            spacing={{ xs: 4, md: 6 }}
            sx={{ alignItems: 'center' }}
          >
            <Grid
              size={{ xs: 12, md: 7 }}
              sx={{ textAlign: { xs: 'center', md: 'left' } }}
            >
              <Chip
                label={town.country}
                size='small'
                sx={{
                  mb: 2,
                  backgroundColor: 'rgba(255,255,255,0.18)',
                  color: '#fff',
                  fontWeight: 600,
                  letterSpacing: 1,
                }}
              />
              <Typography
                variant='h1'
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: 32, md: 50 },
                  lineHeight: 1.15,
                  mb: 2,
                }}
              >
                Buy SmartWhip Cream Chargers in {town.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: 16, md: 20 },
                  opacity: 0.88,
                  mb: 3,
                  maxWidth: 560,
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                Genuine 640g N₂O cream chargers delivered across {town.name} in
                under 30 minutes. {PRICE_SINGLE} a cylinder, {PRICE_CASE} for a
                case of {CASE_SIZE} — ordered entirely over WhatsApp or
                Telegram, no account needed.
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  mb: 4,
                }}
              >
                <Button
                  component='a'
                  href={whatsappUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  variant='contained'
                  size='large'
                  sx={{
                    backgroundColor: '#25D366',
                    color: '#fff',
                    fontWeight: 700,
                    px: 4,
                    py: 1.75,
                    borderRadius: 3,
                    fontSize: 16,
                    '&:hover': { backgroundColor: '#1db854' },
                  }}
                >
                  Order via WhatsApp
                </Button>
                <Button
                  component='a'
                  href={telegramUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  variant='contained'
                  size='large'
                  sx={{
                    backgroundColor: '#229ED9',
                    color: '#fff',
                    fontWeight: 700,
                    px: 4,
                    py: 1.75,
                    borderRadius: 3,
                    fontSize: 16,
                    '&:hover': { backgroundColor: '#1a89be' },
                  }}
                >
                  Order via Telegram
                </Button>
              </Box>

              {/* Trust badges */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 3,
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  flexWrap: 'wrap',
                  opacity: 0.85,
                }}
              >
                {[
                  'Under 30 min',
                  '7 Days a Week',
                  'Discreet Packaging',
                  'Genuine SmartWhip',
                ].map((b) => (
                  <Typography key={b} sx={{ fontSize: 13, fontWeight: 500 }}>
                    ✓ {b}
                  </Typography>
                ))}
              </Box>
            </Grid>

            {/* Product shot — the page previously carried no image of the
                thing being sold at all. */}
            <Grid size={{ xs: 12, md: 5 }}>
              {/* None of the product shots have a genuinely transparent
                  background -- the alpha channel is opaque white -- so the
                  image is framed as a deliberate white product panel rather
                  than left as a bare rectangle on the blue gradient. */}
              <Box
                sx={{
                  maxWidth: 420,
                  mx: 'auto',
                  backgroundColor: '#fff',
                  borderRadius: 4,
                  p: { xs: 2, md: 2.5 },
                  boxShadow: '0 18px 40px rgba(0,0,0,0.18)',
                }}
              >
                <Image
                  src={HERO_SHOT.src}
                  width={HERO_SHOT.width}
                  height={HERO_SHOT.height}
                  alt={`${HERO_SHOT.alt}, as delivered in ${town.name}`}
                  priority
                  sizes='(max-width: 900px) 90vw, 420px'
                  style={{ width: '100%', height: 'auto' }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── Main Content ── */}
      <Container
        maxWidth='lg'
        sx={{ mt: { xs: 8, md: 12 }, mb: { xs: 8, md: 12 } }}
      >
        <Grid container spacing={{ xs: 4, md: 8 }}>
          {/* ── Left Column ── */}
          <Grid size={{ xs: 12, md: 8 }}>
            {/* Intro */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h2'
                sx={{ fontWeight: 700, fontSize: { xs: 24, md: 34 }, mb: 3 }}
              >
                Buy SmartWhip 640g Cream Chargers in {town.name}, {town.country}
              </Typography>
              <Typography
                sx={{ fontSize: 16, color: 'text.secondary', lineHeight: 1.9 }}
              >
                {copy.intro}
              </Typography>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* ── What you can order ── */}
            <Box sx={{ mb: 6 }} id='product'>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 21, md: 27 }, mb: 2 }}
              >
                SmartWhip 640g — What You Can Order in {town.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: 15,
                  color: 'text.secondary',
                  lineHeight: 1.85,
                  mb: 4,
                }}
              >
                {copy.productIntro}
              </Typography>

              <Grid container spacing={3}>
                {BUY_OPTIONS.map((opt) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={opt.id}>
                    <Box
                      sx={{
                        height: '100%',
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        backgroundColor: 'background.paper',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: 'rgba(8,122,231,0.06)',
                          p: 2,
                          display: 'flex',
                          justifyContent: 'center',
                        }}
                      >
                        <Image
                          src={opt.image.src}
                          width={opt.image.width}
                          height={opt.image.height}
                          alt={opt.image.alt}
                          sizes='(max-width: 600px) 80vw, 300px'
                          style={{
                            width: '100%',
                            maxWidth: 240,
                            height: 'auto',
                          }}
                        />
                      </Box>
                      <Box sx={{ p: 3, flexGrow: 1 }}>
                        <Typography
                          sx={{ fontWeight: 700, fontSize: 16, mb: 0.5 }}
                        >
                          {opt.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontWeight: 800,
                            fontSize: 26,
                            color: 'primary.main',
                            lineHeight: 1.2,
                          }}
                        >
                          {opt.price}
                        </Typography>
                        <Typography
                          sx={{ fontSize: 13, color: 'text.disabled', mb: 1.5 }}
                        >
                          {opt.unit}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 14,
                            color: 'text.secondary',
                            lineHeight: 1.7,
                          }}
                        >
                          {opt.blurb}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Delivery + replacement terms. Google expects the
                  hasMerchantReturnPolicy and shippingDetails it reads from the
                  structured data to be visible on the page too. */}
              <Box
                sx={{
                  mt: 3,
                  p: 2.5,
                  borderRadius: 3,
                  backgroundColor: 'rgba(8,122,231,0.06)',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Grid container spacing={2}>
                  {[
                    {
                      t: 'Delivery included',
                      d: `${PRICE_SINGLE} and ${PRICE_CASE} are delivered prices in ${town.name} — no delivery charge and no minimum order.`,
                    },
                    {
                      t: 'Faulty cylinder? We replace it',
                      d: 'If anything arrives faulty, tell us within 14 days and we send a replacement free of charge.',
                    },
                    {
                      t: 'Nothing to send back',
                      d: 'You keep the original cylinder. There is no return to arrange and no return postage to pay.',
                    },
                  ].map((item) => (
                    <Grid size={{ xs: 12, sm: 4 }} key={item.t}>
                      <Typography
                        sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}
                      >
                        {item.t}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 13.5,
                          color: 'text.secondary',
                          lineHeight: 1.65,
                        }}
                      >
                        {item.d}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Specs */}
              <Box sx={{ mt: 4 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 2 }}>
                  Cylinder specification
                </Typography>
                <Grid container spacing={0}>
                  {SPECS.map((spec, i) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={spec.label}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 2,
                          py: 1.25,
                          px: { xs: 0, sm: i % 2 === 0 ? 0 : 2 },
                          borderBottom: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <Typography
                          sx={{ fontSize: 14, color: 'text.secondary' }}
                        >
                          {spec.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 600,
                            textAlign: 'right',
                          }}
                        >
                          {spec.value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* About the town */}
            {wiki && (
              <>
                <Box sx={{ mb: 6 }}>
                  <Typography
                    variant='h3'
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: 22, md: 30 },
                      mb: 4,
                    }}
                  >
                    About {town.name}
                  </Typography>
                  <WikiContent
                    extract={wiki.extract}
                    fullContent={wiki.fullContent}
                  />
                </Box>
                <Divider sx={{ my: 6 }} />
              </>
            )}

            {/* Delivery coverage */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 2 }}
              >
                SmartWhip Delivery Coverage in {town.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: 15,
                  color: 'text.secondary',
                  lineHeight: 1.85,
                  mb: 3,
                }}
              >
                {copy.coverage}
              </Typography>
              <Typography
                sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85 }}
              >
                Not sure if we deliver to your exact address in {town.name}?
                Simply message us on WhatsApp or Telegram with your postcode and
                we&apos;ll confirm instantly. We&apos;re expanding our coverage
                across {town.country} constantly — if we can&apos;t reach you
                today, we likely can soon.
              </Typography>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* Why SmartWhip */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 4 }}
              >
                Why Choose SmartWhip UK in {town.name}?
              </Typography>
              <Typography
                sx={{
                  fontSize: 15,
                  color: 'text.secondary',
                  lineHeight: 1.85,
                  mb: 4,
                }}
              >
                {copy.whyIntro}
              </Typography>
              <Grid container spacing={3}>
                {features.map((f) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={f.title}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        backgroundColor: 'background.paper',
                        boxShadow: 1,
                        height: '100%',
                        borderLeft: '3px solid',
                        borderColor: 'primary.main',
                      }}
                    >
                      <Typography sx={{ fontWeight: 700, mb: 1, fontSize: 15 }}>
                        {f.title}
                      </Typography>
                      <Typography
                        sx={{
                          color: 'text.secondary',
                          fontSize: 14,
                          lineHeight: 1.7,
                        }}
                      >
                        {f.desc}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* UK N2O Law & Stats */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 2 }}
              >
                Nitrous Oxide in the UK: Legal Status &amp; Statistics
              </Typography>
              <Typography
                sx={{
                  fontSize: 15,
                  color: 'text.secondary',
                  lineHeight: 1.85,
                  mb: 4,
                }}
              >
                Understanding the legal landscape around N₂O in the UK is
                important for both consumers and professionals. Below is a
                factual overview of the current legal position and relevant
                public health data. SmartWhip products are sold for legitimate
                culinary and professional use — cream chargers are used
                commercially by chefs and catering businesses across {town.name}{' '}
                and the wider {town.country} region.
              </Typography>

              <Grid container spacing={3}>
                {UK_N2O_STATS.map((stat) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={stat.label}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        backgroundColor: 'background.paper',
                        boxShadow: 1,
                        height: '100%',
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: 'text.disabled',
                          textTransform: 'uppercase',
                          letterSpacing: 1,
                          mb: 0.5,
                        }}
                      >
                        {stat.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: 20,
                          color: 'primary.main',
                          mb: 1,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 13,
                          color: 'text.secondary',
                          lineHeight: 1.7,
                        }}
                      >
                        {stat.detail}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Box
                sx={{
                  mt: 4,
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: 'text.secondary',
                    lineHeight: 1.8,
                  }}
                >
                  <strong>Sources:</strong> Office for National Statistics (ONS)
                  Drug Poisoning Deaths 2023; Home Office Drug Misuse: Findings
                  from the Crime Survey for England and Wales 2023/24; NHS
                  Digital Hospital Episode Statistics 2022–23; Misuse of Drugs
                  Act 1971 (Amendment Order 2023). Data for {town.name} may vary
                  — local police force statistics can be requested from your
                  regional constabulary.
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* ── What arrives, and what it does ── */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 4 }}
              >
                What Arrives at Your Door in {town.name}
              </Typography>
              <Grid container spacing={3}>
                {[
                  {
                    img: STOCK_SHOT,
                    heading: 'Straight from sealed stock',
                    body: `We hold genuine SmartWhip cylinders in boxed, UN 1070 labelled stock rather than ordering them in per customer. That is why a ${town.name} order can leave within minutes of being confirmed.`,
                  },
                  {
                    img: KIT_SHOT,
                    heading: 'Works with any regulator setup',
                    body: 'The 640g cylinder uses a standard M11 valve, so it fits the usual pressure regulators and hoses and feeds a normal cream dispenser. If you already own the kit, it will connect.',
                  },
                  {
                    img: RESULT_SHOT,
                    heading: 'Built for consistent results',
                    body: `One 640g cylinder carries roughly eighty 8g chargers' worth of N₂O, so you reload far less often — the reason most professional kitchens in ${town.name} move up to it.`,
                  },
                ].map((card) => (
                  <Grid size={{ xs: 12, md: 4 }} key={card.heading}>
                    <Box
                      sx={{
                        height: '100%',
                        borderRadius: 3,
                        overflow: 'hidden',
                        border: '1px solid',
                        borderColor: 'divider',
                        backgroundColor: 'background.paper',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          width: '100%',
                          aspectRatio: '4 / 3',
                        }}
                      >
                        <Image
                          src={card.img.src}
                          alt={card.img.alt}
                          fill
                          sizes='(max-width: 900px) 100vw, 320px'
                          style={{ objectFit: 'cover' }}
                        />
                      </Box>
                      <Box sx={{ p: 2.5 }}>
                        <Typography
                          sx={{ fontWeight: 700, fontSize: 15, mb: 1 }}
                        >
                          {card.heading}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 14,
                            color: 'text.secondary',
                            lineHeight: 1.7,
                          }}
                        >
                          {card.body}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* How to order */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 4 }}
              >
                How to Order SmartWhip in {town.name}
              </Typography>
              <Grid container spacing={3}>
                {[
                  {
                    step: '01',
                    title: 'Choose Your Channel',
                    desc: 'Tap WhatsApp or Telegram below — both are instant and secure.',
                  },
                  {
                    step: '02',
                    title: 'Send Your Order',
                    desc: "Tell us what you need. We'll confirm availability and pricing within minutes.",
                  },
                  {
                    step: '03',
                    title: 'Confirm & Pay',
                    desc: 'We accept various payment methods. Once confirmed, your order is on its way.',
                  },
                  {
                    step: '04',
                    title: 'Fast Delivery',
                    desc: `Your SmartWhip arrives in ${town.name} fast — typically under 30 minutes.`,
                  },
                ].map((s) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={s.step}>
                    <Box
                      sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          backgroundColor: 'primary.main',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: 13,
                          flexShrink: 0,
                        }}
                      >
                        {s.step}
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
                          {s.title}
                        </Typography>
                        <Typography
                          sx={{
                            color: 'text.secondary',
                            fontSize: 14,
                            lineHeight: 1.7,
                          }}
                        >
                          {s.desc}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* FAQ Section */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 4 }}
              >
                Frequently Asked Questions — SmartWhip {town.name}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {faqs.map(({ q, a }, i) => (
                  <Box
                    key={i}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      backgroundColor: 'background.paper',
                      boxShadow: 1,
                      borderLeft: '3px solid',
                      borderColor: 'primary.main',
                    }}
                  >
                    <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1 }}>
                      {q}
                    </Typography>
                    <Typography
                      sx={{
                        color: 'text.secondary',
                        fontSize: 14,
                        lineHeight: 1.75,
                      }}
                    >
                      {a}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* CTA block */}
            <Box
              sx={{
                background: 'linear-gradient(135deg, #087ae7 0%, #0550a0 100%)',
                borderRadius: 4,
                p: { xs: 4, md: 6 },
                color: '#fff',
                textAlign: 'center',
                mb: 2,
              }}
            >
              <Typography
                variant='h4'
                sx={{ fontWeight: 700, mb: 1.5, fontSize: { xs: 22, md: 28 } }}
              >
                {copy.closer}
              </Typography>
              <Typography sx={{ opacity: 0.88, mb: 4, fontSize: 16 }}>
                Message us now and get your SmartWhip delivered fast — no
                account, no fuss.
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <Button
                  component='a'
                  href={whatsappUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  variant='contained'
                  size='large'
                  sx={{
                    backgroundColor: '#25D366',
                    color: '#fff',
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    fontSize: 16,
                    '&:hover': { backgroundColor: '#1db854' },
                  }}
                >
                  WhatsApp Order
                </Button>
                <Button
                  component='a'
                  href={telegramUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  variant='contained'
                  size='large'
                  sx={{
                    backgroundColor: '#229ED9',
                    color: '#fff',
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    fontSize: 16,
                    '&:hover': { backgroundColor: '#1a89be' },
                  }}
                >
                  Telegram Order
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* ── Right Sidebar ── */}
          <Grid size={{ xs: 12, md: 4 }}>
            {/* Nearby towns */}
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 3,
                p: 3,
                mb: 4,
                boxShadow: 1,
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 2.5 }}>
                Nearby Areas in {COUNTRIES[town.countrySlug]?.label}
              </Typography>
              {nearby.map((t) => (
                <Box key={t.slug} sx={{ mb: 1.5 }}>
                  <Link
                    href={`/buy/${town.countrySlug}/${t.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <Typography
                      sx={{
                        color: 'primary.main',
                        fontWeight: 500,
                        fontSize: 14,
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      SmartWhip {t.name} →
                    </Typography>
                  </Link>
                </Box>
              ))}
            </Box>

            {/* Other countries */}
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 3,
                p: 3,
                mb: 4,
                boxShadow: 1,
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 2.5 }}>
                Other UK Regions
              </Typography>
              {countryTowns.map((c) => (
                <Box key={c.slug} sx={{ mb: 1.5 }}>
                  <Link
                    href={`/buy/${c.slug}/${COUNTRIES[c.slug].towns[0].slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <Typography
                      sx={{
                        color: 'primary.main',
                        fontWeight: 500,
                        fontSize: 14,
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      SmartWhip in {c.label} →
                    </Typography>
                  </Link>
                </Box>
              ))}
              <Box sx={{ mt: 3 }}>
                <Link href='/' style={{ textDecoration: 'none' }}>
                  <Typography
                    sx={{
                      color: 'text.secondary',
                      fontSize: 13,
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    ← View all UK towns
                  </Typography>
                </Link>
              </Box>
            </Box>

            {/* Quick info */}
            <Box
              sx={{
                backgroundColor: 'primary.main',
                borderRadius: 3,
                p: 3,
                color: '#fff',
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 2 }}>
                Quick Info
              </Typography>
              {[
                { label: 'Area', value: town.name },
                { label: 'Country', value: town.country },
                { label: 'Delivery Time', value: 'Under 30 min' },
                { label: 'Order Method', value: 'WhatsApp / Telegram' },
                { label: 'Availability', value: '7 Days a Week' },
              ].map((row) => (
                <Box
                  key={row.label}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                    fontSize: 13,
                  }}
                >
                  <Typography sx={{ fontSize: 13, opacity: 0.75 }}>
                    {row.label}
                  </Typography>
                  <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                    {row.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* ── Bottom: More Town Links ── */}
      <Box
        sx={{
          backgroundColor: 'background.paper',
          py: { xs: 8, md: 12 },
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth='lg'>
          {/* More towns in same country */}
          {moreTowns.length > 0 && (
            <Box sx={{ mb: 8 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 20, md: 26 }, mb: 1.5 }}
              >
                More {COUNTRIES[town.countrySlug]?.label} Towns We Deliver To
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: 15, mb: 4 }}>
                We cover a wide area across {COUNTRIES[town.countrySlug]?.label}
                . Find your nearest town for fast SmartWhip delivery.
              </Typography>
              <Grid container spacing={2}>
                {moreTowns.map((t) => (
                  <Grid size={{ xs: 6, sm: 4, md: 3 }} key={t.slug}>
                    <Link
                      href={`/buy/${town.countrySlug}/${t.slug}`}
                      style={{ textDecoration: 'none' }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                          textAlign: 'center',
                          transition: 'all 0.18s',
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'primary.main',
                            '& .town-link-text': { color: '#fff' },
                          },
                        }}
                      >
                        <Typography
                          className='town-link-text'
                          sx={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: 'text.primary',
                            transition: 'color 0.18s',
                          }}
                        >
                          SmartWhip {t.name}
                        </Typography>
                      </Box>
                    </Link>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Cross-country towns */}
          {crossTowns.length > 0 && (
            <Box sx={{ mb: 8 }}>
              <Typography
                variant='h3'
                sx={{ fontWeight: 700, fontSize: { xs: 20, md: 26 }, mb: 1.5 }}
              >
                Nearby Cities &amp; Towns Across the UK We Also Deliver To
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: 15, mb: 4 }}>
                SmartWhip UK covers all four nations. Explore delivery areas in
                Scotland, Wales, England and Northern Ireland.
              </Typography>
              <Grid container spacing={2}>
                {crossTowns.map((t) => (
                  <Grid
                    size={{ xs: 6, sm: 4, md: 3 }}
                    key={`${t.countrySlug}-${t.slug}`}
                  >
                    <Link
                      href={`/buy/${t.countrySlug}/${t.slug}`}
                      style={{ textDecoration: 'none' }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                          textAlign: 'center',
                          transition: 'all 0.18s',
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'primary.main',
                            '& .town-link-text': { color: '#fff' },
                            '& .town-country-text': {
                              color: 'rgba(255,255,255,0.75)',
                            },
                          },
                        }}
                      >
                        <Typography
                          className='town-link-text'
                          sx={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: 'text.primary',
                            transition: 'color 0.18s',
                          }}
                        >
                          SmartWhip {t.name}
                        </Typography>
                        <Typography
                          className='town-country-text'
                          sx={{
                            fontSize: 11,
                            color: 'text.disabled',
                            transition: 'color 0.18s',
                          }}
                        >
                          {t.country}
                        </Typography>
                      </Box>
                    </Link>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Back home */}
          <Box sx={{ textAlign: 'center', pt: 4 }}>
            <Link href='/' style={{ textDecoration: 'none' }}>
              <Typography
                sx={{
                  color: 'primary.main',
                  fontWeight: 600,
                  fontSize: 15,
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                ← View All UK Delivery Areas
              </Typography>
            </Link>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'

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
import { buildWhatsAppOrderUrl, buildTelegramOrderUrl } from '@/configs/contact.config'
import { fetchCheckoutLinks } from '@/lib/linkmanager'
import { SITE_URL } from '@/configs/app.config'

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

  // Title order is driven by Search Console data, not by how we talk internally:
  //   * "SmartWhip {town}" is the exact query people type -- it leads.
  //   * "same day" is this site's single best performer (pos ~2.2, 33% CTR).
  //   * "cream charger" is a ~1,500-impression/2-month cluster the site had no
  //     coverage of at all, while a competitor ranks pos 4 for it.
  // "Buy ... | SmartWhip UK" led with a phrase nobody searches and spent the
  // most valuable part of the title on brand padding.
  const title = `SmartWhip ${town.name} – Same Day Cream Charger Delivery`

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

      `Get your SmartWhip 640g N₂O cylinders delivered to ${town.name}, ${town.country} in under 30 minutes. Easy ordering via WhatsApp or Telegram. No account required — genuine, discreet, and reliable every day.`
  ];

  const slugHash = slug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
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
    `nitrous oxide ${town.name}`,
    `FastGas ${town.name}`,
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

function WikiContent({ extract, fullContent }: { extract: string; fullContent?: string }) {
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
                sx={{ fontWeight: 700, fontSize: { xs: 16, md: 19 }, mb: 1, color: 'text.primary' }}
              >
                {heading}
              </Typography>
              <Typography sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85 }}>
                {body}
              </Typography>
            </Box>
          )
        }
        return (
          <Typography
            key={i}
            sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85, mb: 2 }}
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
    {
      q: `Where in ${town.name} do you deliver SmartWhip?`,
      a: `We deliver SmartWhip 640g N₂O cream chargers across ${town.name} and the surrounding area in ${town.country}. Our couriers cover the town centre and most residential and commercial postcodes. Message us on WhatsApp or Telegram with your postcode to confirm coverage before ordering.`,
    },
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
      a: `We supply the authentic SmartWhip 640g N₂O cream charger in ${town.name}. Each canister contains 640 grams of food-grade nitrous oxide — equivalent to approximately 80 standard 8g chargers. We also stock compatible SmartWhip regulators. Contact us for current pricing and bulk rates.`,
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
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'SmartWhip Products',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: 'SmartWhip 640g N₂O Cream Charger',
                sku: 'SW-640G',
              },
              priceCurrency: 'GBP',
              availability: 'https://schema.org/InStock',
              deliveryLeadTime: {
                '@type': 'QuantitativeValue',
                minValue: 15,
                maxValue: 30,
                unitCode: 'MIN',
              },
            },
          ],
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
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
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

  const whatsappUrl = buildWhatsAppOrderUrl(town.name, checkoutLinks.whatsappUrl)
  const telegramUrl = buildTelegramOrderUrl(town.name, checkoutLinks.telegramUrl)

  const countryTowns = Object.entries(COUNTRIES)
    .filter(([k]) => k !== town.countrySlug)
    .map(([k, v]) => ({ slug: k, label: v.label }))

  const pageUrl = `${SITE_URL}/buy/${town.countrySlug}/${slug}`
  const faqs = getTownFAQs(town)
  const townJsonLd = buildTownJsonLd(town, pageUrl, whatsappUrl, telegramUrl, faqs)

  return (
    <Box sx={{ minHeight: '100vh', pb: 0 }}>

      <Script
        id={`town-jsonld-${slug}`}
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
        <Container maxWidth='md'>
          <Chip
            label={town.country}
            size='small'
            sx={{ mb: 2, backgroundColor: 'rgba(255,255,255,0.18)', color: '#fff', fontWeight: 600, letterSpacing: 1 }}
          />
          <Typography
            variant='h1'
            sx={{
              fontWeight: 800,
              fontSize: { xs: 32, md: 54 },
              lineHeight: 1.15,
              mb: 2,
            }}
          >
            SmartWhip Cream Chargers in {town.name}
          </Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 20 }, opacity: 0.88, mb: 5, maxWidth: 560, mx: 'auto' }}>
            Premium 640g N₂O cream chargers delivered fast across {town.name}.
            Order now via WhatsApp or Telegram — no account needed.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 4 }}>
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
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap', opacity: 0.8 }}>
            {['Fast Delivery', '7 Days a Week', 'Discreet Packaging', 'Genuine SmartWhip'].map((b) => (
              <Typography key={b} sx={{ fontSize: 13, fontWeight: 500 }}>
                ✓ {b}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── Main Content ── */}
      <Container maxWidth='lg' sx={{ mt: { xs: 8, md: 12 }, mb: { xs: 8, md: 12 } }}>
        <Grid container spacing={{ xs: 4, md: 8 }}>

          {/* ── Left Column ── */}
          <Grid size={{ xs: 12, md: 8 }}>

            {/* Intro */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant='h2'
                sx={{ fontWeight: 700, fontSize: { xs: 24, md: 34 }, mb: 3 }}
              >
                Buy SmartWhip in {town.name}, {town.country}
              </Typography>
              <Typography sx={{ fontSize: 16, color: 'text.secondary', lineHeight: 1.9 }}>
                SmartWhip UK delivers premium 640g N₂O cream chargers directly to{' '}
                {town.name} residents and businesses. We offer fast, discreet delivery
                within under 30 minutes across {town.name} and the surrounding area.
                Our service operates 7 days a week with no minimum order. Simply message
                us on WhatsApp or Telegram to place your order and a courier will be on
                their way.
              </Typography>
            </Box>

            <Divider sx={{ my: 6 }} />

            {/* About the town */}
            {wiki && (
              <>
                <Box sx={{ mb: 6 }}>
                  <Typography
                    variant='h3'
                    sx={{ fontWeight: 700, fontSize: { xs: 22, md: 30 }, mb: 4 }}
                  >
                    About {town.name}
                  </Typography>
                  <WikiContent extract={wiki.extract} fullContent={wiki.fullContent} />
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
              <Typography sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85, mb: 3 }}>
                Our delivery network covers {town.name} town centre, surrounding residential
                areas, and nearby postcodes across {town.country}. Whether you&apos;re ordering from
                the city centre, a suburb, or a nearby village, we aim to get your SmartWhip
                640g canister to you in under 30 minutes from order confirmation.
              </Typography>
              <Typography sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85 }}>
                Not sure if we deliver to your exact address in {town.name}? Simply message us
                on WhatsApp or Telegram with your postcode and we&apos;ll confirm instantly. We&apos;re
                expanding our coverage across {town.country} constantly — if we can&apos;t reach you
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
              <Grid container spacing={3}>
                {[
                  {
                    title: 'Under 30-Minute Delivery',
                    desc: `We aim to reach most parts of ${town.name} in under 30 minutes from your order being confirmed.`,
                  },
                  {
                    title: 'Genuine SmartWhip 640g',
                    desc: 'Every order contains authentic SmartWhip canisters — the premium professional-grade N₂O product.',
                  },
                  {
                    title: 'Simple Chat Ordering',
                    desc: 'No account, no checkout form. Message us on WhatsApp or Telegram and we handle the rest.',
                  },
                  {
                    title: '7 Days a Week',
                    desc: 'We operate daily across all areas we cover, including weekends and bank holidays.',
                  },
                  {
                    title: 'Discreet Packaging',
                    desc: 'All orders are delivered in plain, unmarked packaging for your privacy.',
                  },
                  {
                    title: 'No Minimum Order',
                    desc: `Whether you need one canister or a bulk order, we deliver to ${town.name} with no minimums.`,
                  },
                ].map((f) => (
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
                      <Typography sx={{ fontWeight: 700, mb: 1, fontSize: 15 }}>{f.title}</Typography>
                      <Typography sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7 }}>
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
              <Typography sx={{ fontSize: 15, color: 'text.secondary', lineHeight: 1.85, mb: 4 }}>
                Understanding the legal landscape around N₂O in the UK is important for both consumers
                and professionals. Below is a factual overview of the current legal position and
                relevant public health data. SmartWhip products are sold for legitimate culinary and
                professional use — cream chargers are used commercially by chefs and catering businesses
                across {town.name} and the wider {town.country} region.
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
                      <Typography sx={{ fontSize: 11, fontWeight: 700, color: 'text.disabled', textTransform: 'uppercase', letterSpacing: 1, mb: 0.5 }}>
                        {stat.label}
                      </Typography>
                      <Typography sx={{ fontWeight: 800, fontSize: 20, color: 'primary.main', mb: 1 }}>
                        {stat.value}
                      </Typography>
                      <Typography sx={{ fontSize: 13, color: 'text.secondary', lineHeight: 1.7 }}>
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
                <Typography sx={{ fontSize: 13, color: 'text.secondary', lineHeight: 1.8 }}>
                  <strong>Sources:</strong> Office for National Statistics (ONS) Drug Poisoning Deaths 2023;
                  Home Office Drug Misuse: Findings from the Crime Survey for England and Wales 2023/24;
                  NHS Digital Hospital Episode Statistics 2022–23; Misuse of Drugs Act 1971 (Amendment
                  Order 2023). Data for {town.name} may vary — local police force statistics can be
                  requested from your regional constabulary.
                </Typography>
              </Box>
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
                  { step: '01', title: 'Choose Your Channel', desc: 'Tap WhatsApp or Telegram below — both are instant and secure.' },
                  { step: '02', title: 'Send Your Order', desc: 'Tell us what you need. We\'ll confirm availability and pricing within minutes.' },
                  { step: '03', title: 'Confirm & Pay', desc: 'We accept various payment methods. Once confirmed, your order is on its way.' },
                  { step: '04', title: 'Fast Delivery', desc: `Your SmartWhip arrives in ${town.name} fast — typically under 30 minutes.` },
                ].map((s) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={s.step}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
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
                        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{s.title}</Typography>
                        <Typography sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7 }}>{s.desc}</Typography>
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
                    <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1 }}>{q}</Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.75 }}>{a}</Typography>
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
              <Typography variant='h4' sx={{ fontWeight: 700, mb: 1.5, fontSize: { xs: 22, md: 28 } }}>
                Ready to order in {town.name}?
              </Typography>
              <Typography sx={{ opacity: 0.88, mb: 4, fontSize: 16 }}>
                Message us now and get your SmartWhip delivered fast — no account, no fuss.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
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
                  <Link href={`/buy/${town.countrySlug}/${t.slug}`} style={{ textDecoration: 'none' }}>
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
                  <Link href={`/buy/${c.slug}/${COUNTRIES[c.slug].towns[0].slug}`} style={{ textDecoration: 'none' }}>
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
                  <Typography sx={{ color: 'text.secondary', fontSize: 13, '&:hover': { color: 'primary.main' } }}>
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
                <Box key={row.label} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, fontSize: 13 }}>
                  <Typography sx={{ fontSize: 13, opacity: 0.75 }}>{row.label}</Typography>
                  <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{row.value}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* ── Bottom: More Town Links ── */}
      <Box sx={{ backgroundColor: 'background.paper', py: { xs: 8, md: 12 }, borderTop: '1px solid', borderColor: 'divider' }}>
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
                We cover a wide area across {COUNTRIES[town.countrySlug]?.label}. Find your nearest
                town for fast SmartWhip delivery.
              </Typography>
              <Grid container spacing={2}>
                {moreTowns.map((t) => (
                  <Grid size={{ xs: 6, sm: 4, md: 3 }} key={t.slug}>
                    <Link href={`/buy/${town.countrySlug}/${t.slug}`} style={{ textDecoration: 'none' }}>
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
                          sx={{ fontSize: 13, fontWeight: 600, color: 'text.primary', transition: 'color 0.18s' }}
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
                SmartWhip UK covers all four nations. Explore delivery areas in Scotland, Wales,
                England and Northern Ireland.
              </Typography>
              <Grid container spacing={2}>
                {crossTowns.map((t) => (
                  <Grid size={{ xs: 6, sm: 4, md: 3 }} key={`${t.countrySlug}-${t.slug}`}>
                    <Link href={`/buy/${t.countrySlug}/${t.slug}`} style={{ textDecoration: 'none' }}>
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
                            '& .town-country-text': { color: 'rgba(255,255,255,0.75)' },
                          },
                        }}
                      >
                        <Typography
                          className='town-link-text'
                          sx={{ fontSize: 13, fontWeight: 600, color: 'text.primary', transition: 'color 0.18s' }}
                        >
                          SmartWhip {t.name}
                        </Typography>
                        <Typography
                          className='town-country-text'
                          sx={{ fontSize: 11, color: 'text.disabled', transition: 'color 0.18s' }}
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
              <Typography sx={{ color: 'primary.main', fontWeight: 600, fontSize: 15, '&:hover': { textDecoration: 'underline' } }}>
                ← View All UK Delivery Areas
              </Typography>
            </Link>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

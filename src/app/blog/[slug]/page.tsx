import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import { posts } from '../posts-data'
import { fetchCheckoutLinks } from '@/lib/linkmanager'
import { SITE_URL } from '@/configs/app.config'

interface Props {
  params: Promise<{ slug: string }>
}

const blogContent: Record<string, string> = {
  'what-is-smartwhip': `SmartWhip is a revolutionary N₂O (nitrous oxide) cream charger system that has transformed the way professionals and home enthusiasts create whipped cream and culinary foams. Unlike traditional 8g single-use chargers, the SmartWhip 640g canister contains significantly more gas, making it far more cost-effective and environmentally conscious.

The SmartWhip system operates using a proprietary regulator that connects to the 640g canister, allowing precise control over gas dispensing. This makes it suitable for everything from whipped cream dispensers to molecular gastronomy applications.

**Key Benefits of SmartWhip 640g:**

SmartWhip canisters hold 640 grams of food-grade N₂O, equivalent to approximately 80 standard 8g chargers. This makes them ideal for high-volume users such as cafés, restaurants, bars, and dedicated home bakers.

The SmartWhip system is designed to be refillable with a compatible regulator, reducing single-use waste compared to traditional chargers. The canisters are made from high-quality materials to ensure safe and consistent performance.

**Who Uses SmartWhip?**

SmartWhip is popular with professional chefs, baristas, home bakers, and anyone who regularly uses whipped cream dispensers. In the UK, demand has grown rapidly as more people discover the convenience and value of the 640g format.

SmartWhip UK delivers genuine SmartWhip 640g canisters to homes and businesses across England, Scotland, Wales and Northern Ireland — typically within 30 minutes of ordering.`,

  'how-to-use-smartwhip': `Using your SmartWhip 640g canister correctly ensures maximum output and the best possible results. Follow this step-by-step guide to get started.

**What You'll Need:**
- SmartWhip 640g N₂O canister
- Compatible SmartWhip regulator
- Whipped cream dispenser (iSi, Mosa, or similar)

**Step 1: Connect the Regulator**
Attach the SmartWhip regulator to the canister by screwing it on clockwise until secure. Do not overtighten.

**Step 2: Prepare Your Dispenser**
Fill your whipped cream dispenser with your chosen liquid (cream, cocktail mix, etc.) to no more than the maximum fill line. Replace the head of the dispenser securely.

**Step 3: Charge the Dispenser**
Connect the regulator hose to the dispenser head nozzle. Open the regulator valve slowly, allowing gas to flow into the dispenser. Most dispensers require 1–2 seconds of gas for optimal results.

**Step 4: Shake and Dispense**
Once charged, shake the dispenser vigorously and dispense as required. Shake between uses for consistent texture.

**Storage and Safety:**
Store your SmartWhip canister upright in a cool, dry place away from direct sunlight. Keep the regulator cap on when not in use. Always handle with care and keep out of reach of children.

SmartWhip UK supplies all orders with safe-handling instructions. If you have any questions, reach out to us via WhatsApp or Telegram.`,

  'smartwhip-delivery-uk': `SmartWhip UK has built one of the fastest delivery networks for N₂O cream chargers in the United Kingdom. Here's how our delivery system works and which areas we cover.

**How Fast Is Delivery?**

Our standard delivery time is under 30 minutes from order confirmation. In many urban areas we achieve delivery in 15–20 minutes. Delivery times may vary depending on your location, traffic conditions, and current order volume.

**Which Areas Do We Cover?**

We deliver SmartWhip across England, Scotland, Wales and Northern Ireland. Our coverage includes major cities like London, Manchester, Birmingham, Leeds, Liverpool, Bristol, and Newcastle, as well as hundreds of towns and suburban areas.

**How to Place Your Order**

Simply message us on WhatsApp or Telegram. Tell us your delivery address and what you need. We'll confirm availability, pricing, and estimated delivery time within minutes.

**Payment Methods**

We accept a range of payment methods. Details are provided when you place your order via WhatsApp or Telegram.

**Packaging**

All orders are dispatched in plain, discreet packaging. There is no branding on the outside of the delivery that identifies the contents.`,

  'smartwhip-vs-standard-chargers': `If you've been using standard 8g cream chargers and are considering switching to the SmartWhip 640g format, here's everything you need to know about the key differences.

**Capacity: 640g vs 8g**

The most obvious difference is size. A single SmartWhip 640g canister contains the equivalent of approximately 80 standard 8g chargers. For high-volume users — cafés, restaurants, bars, caterers, and dedicated home bakers — this is a game changer. You spend less time reloading and more time creating.

**Cost Efficiency**

When you calculate the cost per litre of N₂O, the SmartWhip 640g format is significantly more economical than buying individual 8g chargers in bulk. The savings compound quickly for anyone using cream chargers regularly.

**Waste Reduction**

Standard 8g chargers generate substantial single-use waste — each charge produces one small spent cartridge. With SmartWhip 640g, a single canister lasts the equivalent of 80 uses. This is a meaningful reduction in packaging waste for environmentally conscious users.

**Equipment Compatibility**

To use the SmartWhip 640g canister, you need a compatible SmartWhip regulator. This connects to the canister and allows you to charge any standard whipped cream dispenser (iSi, Mosa, and similar brands). If you're currently using 8g chargers with a standard dispenser, you'll need to add the regulator to your setup — it's a one-time purchase that pays for itself quickly.

**Portability**

Standard 8g chargers are small and easy to transport individually. The SmartWhip 640g canister is larger and best suited for use at a fixed location — a kitchen, bar, or catering setup — rather than being carried in a pocket.

**Availability**

SmartWhip UK delivers genuine 640g canisters to most UK postcodes in under 30 minutes via WhatsApp or Telegram. Standard 8g chargers are widely available in shops, but the SmartWhip 640g format is a specialist product best ordered direct.

**Which Should You Choose?**

If you use more than a handful of chargers per week, the SmartWhip 640g format will save you money and reduce waste. For occasional home use, standard 8g chargers may be more convenient. For professional or semi-professional use, SmartWhip 640g is the clear choice.`,

  'buy-smartwhip-near-me': `Looking to buy SmartWhip near you? SmartWhip UK delivers to almost every major town and city across England, Scotland, Wales and Northern Ireland — often in under 30 minutes.

**How Our Delivery Works**

Unlike traditional online retailers, we don't ship by courier overnight. Our delivery model is built for speed: once you place an order via WhatsApp or Telegram, a local courier dispatches immediately. Most customers in covered areas receive their order within 15–30 minutes.

**Finding Your Nearest Delivery Area**

We cover hundreds of locations across the UK. Simply visit the Buy page on our website and browse by country and town. If your town is listed, you can order immediately. If it isn't listed, message us anyway — our coverage is expanding constantly and we may still be able to help.

**Coverage Across the UK**

Our delivery network currently includes:

- **England**: London, Manchester, Birmingham, Leeds, Liverpool, Sheffield, Bristol, Newcastle, Nottingham, Leicester, and many more.
- **Scotland**: Glasgow, Edinburgh, Aberdeen, Dundee, and surrounding areas.
- **Wales**: Cardiff, Swansea, Newport, and other major towns.
- **Northern Ireland**: Belfast, Derry, Lisburn, Newry, and surrounding areas.

**How to Order**

1. Find your town on our website or message us directly.
2. Send your order via WhatsApp or Telegram — no account required.
3. Confirm your address and payment method.
4. Receive your SmartWhip 640g canisters in under 30 minutes.

**What We Supply**

We stock genuine SmartWhip 640g N₂O cream chargers — the premium professional-grade product trusted by chefs, baristas, and culinary professionals across the UK. We do not supply counterfeit or inferior products.

If you're searching for SmartWhip near you, the fastest way to find out if we cover your area is to message us directly on WhatsApp or Telegram.`,

  'smartwhip-whatsapp-order': `Ordering SmartWhip has never been easier. Simply message us on WhatsApp or Telegram and we'll have your order on its way within minutes. Here's exactly how the process works.

**Step 1: Choose WhatsApp or Telegram**

Both channels work equally well. WhatsApp is the most popular choice for UK customers, but Telegram is just as fast and equally secure. Both are free to use and don't require you to share any unnecessary personal information.

Find our contact buttons on any town page or on the Order page of our website.

**Step 2: Send Your Message**

When you message us, include:
- What you'd like to order (e.g. "2x SmartWhip 640g canisters")
- Your delivery address or postcode
- Any specific delivery instructions (e.g. buzzer code, leave at door)

You don't need to use any particular format — just tell us what you need in plain English and we'll take it from there.

**Step 3: Confirm Availability and Pricing**

We'll respond within minutes to confirm:
- That we cover your area
- Current pricing and any available deals
- Estimated delivery time

**Step 4: Payment**

Once you've confirmed your order, we'll share payment details. We accept a range of methods — full details provided on request during checkout.

**Step 5: Delivery**

After payment is confirmed, your order is dispatched immediately. Most customers in covered areas receive their SmartWhip within 15–30 minutes.

**Tips for Faster Ordering**

- Message us during our busiest hours (evenings and weekends) slightly earlier if you want the fastest response.
- If you're a returning customer, just say so — we can process repeat orders even faster.
- Always include your postcode so we can confirm coverage instantly.

Our WhatsApp and Telegram ordering system is available 7 days a week. There's no account to create, no checkout form to fill in, and no waiting around for a shipping confirmation email.`,
}

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: `${post.title} | SmartWhip UK Blog`,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/blog/${slug}` },
    openGraph: {
      title: `${post.title} | SmartWhip UK Blog`,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${slug}`,
      siteName: 'SmartWhip UK',
      locale: 'en_GB',
      type: 'article',
    },
  }
}

function buildArticleJsonLd(post: (typeof posts)[0], slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${slug}`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      '@type': 'Organization',
      name: 'SmartWhip UK',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SmartWhip UK',
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${slug}`,
    },
    isPartOf: {
      '@type': 'Blog',
      name: 'SmartWhip UK Blog',
      url: `${SITE_URL}/blog`,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()

  const content = blogContent[slug] ?? post.excerpt
  const { whatsappUrl, telegramUrl } = await fetchCheckoutLinks()
  const articleJsonLd = buildArticleJsonLd(post, slug)

  return (
    <Box sx={{ pb: 12 }}>
      {/* Plain <script>, not next/script -- see the town page for why. */}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Hero */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #087ae7 0%, #0550a0 100%)',
          color: '#fff',
          pt: { xs: 14, md: 18 },
          pb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth='md'>
          <Box sx={{ mb: 2 }}>
            <Link href='/blog' style={{ textDecoration: 'none' }}>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: 14,
                  '&:hover': { color: '#fff' },
                }}
              >
                ← Back to Blog
              </Typography>
            </Link>
          </Box>
          <Typography
            variant='h1'
            sx={{
              fontWeight: 800,
              fontSize: { xs: 26, md: 44 },
              lineHeight: 1.25,
              mb: 2,
            }}
          >
            {post.title}
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, opacity: 0.8 }}>
            <Typography sx={{ fontSize: 14 }}>{post.date}</Typography>
            <Typography sx={{ fontSize: 14 }}>{post.readTime}</Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth='md' sx={{ mt: 6 }}>
        <Typography
          sx={{
            fontSize: 16,
            lineHeight: 1.9,
            color: 'text.secondary',
            mb: 4,
            whiteSpace: 'pre-line',
          }}
        >
          {content}
        </Typography>

        <Box
          sx={{
            background: 'linear-gradient(135deg, #087ae7 0%, #0550a0 100%)',
            borderRadius: 4,
            p: { xs: 3, md: 5 },
            color: '#fff',
            textAlign: 'center',
            mt: 6,
          }}
        >
          <Typography variant='h4' sx={{ fontWeight: 700, mb: 1 }}>
            Ready to Order SmartWhip?
          </Typography>
          <Typography sx={{ opacity: 0.9, mb: 3 }}>
            Fast delivery across the UK — message us now to place your order.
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
              sx={{
                backgroundColor: '#25D366',
                color: '#fff',
                fontWeight: 700,
                px: 4,
                borderRadius: 3,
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
              sx={{
                backgroundColor: '#229ED9',
                color: '#fff',
                fontWeight: 700,
                px: 4,
                borderRadius: 3,
                '&:hover': { backgroundColor: '#1a89be' },
              }}
            >
              Order via Telegram
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

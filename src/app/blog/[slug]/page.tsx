import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import { posts } from '../posts-data'
import { fetchCheckoutLinks } from '@/lib/linkmanager'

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

Our target delivery time is under 30 minutes for most major UK towns and cities. In practice, many orders arrive even faster. We use a network of local delivery partners to ensure speed without compromising reliability.

**Which Areas Do We Cover?**

We deliver SmartWhip 640g canisters across:
- **England** – All major cities and towns including London, Manchester, Birmingham, Leeds, Liverpool, Sheffield, Bristol, and hundreds more.
- **Scotland** – Glasgow, Edinburgh, Aberdeen, Dundee, Inverness, and other key areas.
- **Wales** – Cardiff, Swansea, Newport, Wrexham, and surrounding towns.
- **Northern Ireland** – Belfast, Derry, Lisburn, Newry, and more.

**How to Order**

Ordering is simple. Message us via WhatsApp or Telegram with your location and the quantity you need. We'll confirm your order and dispatch immediately. Payment is collected on delivery or via bank transfer depending on your preference.

**Tracking Your Order**

Once your order is dispatched, your driver will be in touch via WhatsApp or Telegram to keep you updated on arrival time.`,

  'smartwhip-vs-standard-chargers': `If you regularly use whipped cream chargers, you've probably wondered whether it's worth switching from standard 8g chargers to the SmartWhip 640g format. Here's a comprehensive comparison.

**Standard 8g Chargers**

Standard cream chargers contain just 8 grams of N₂O and are designed for single use. Each one charges a dispenser once. For high-volume users, this means constantly loading new chargers, significant ongoing cost, and a large amount of single-use waste.

**SmartWhip 640g Canisters**

The SmartWhip 640g canister contains 640 grams of N₂O — equivalent to 80 standard 8g chargers. With a compatible regulator, you can dispense gas precisely and use the same canister across dozens of sessions.

**Cost Comparison**

On a per-gram basis, the SmartWhip 640g format is considerably more cost-effective than buying individual 8g chargers. For anyone using more than a few chargers a week, the savings add up quickly.

**Environmental Impact**

Switching to SmartWhip significantly reduces single-use charger waste. Instead of discarding dozens of small metal capsules, you reuse a single large canister until it's empty, then dispose of it responsibly.

**Which Is Right for You?**

If you use whipped cream chargers regularly — whether for a coffee shop, restaurant, bar, or home kitchen — SmartWhip 640g is the clear choice. The upfront cost is slightly higher, but the value, convenience and environmental benefits far outweigh the alternative.`,

  'buy-smartwhip-near-me': `Finding where to buy SmartWhip near you in the UK has never been easier. SmartWhip UK delivers to almost every major town and city across England, Scotland, Wales and Northern Ireland.

**How to Find Your Town**

Visit our homepage and use the search bar to find your town or city. Every location has its own dedicated page with ordering information and delivery details.

**Coverage Across the UK**

We currently deliver SmartWhip 640g canisters to over 90 major UK locations, including:

**England:** London, Manchester, Birmingham, Leeds, Liverpool, Sheffield, Bristol, Newcastle, Nottingham, Leicester, Coventry, Southampton, Brighton, Cambridge, Oxford, York, and many more.

**Scotland:** Glasgow, Edinburgh, Aberdeen, Dundee, Inverness, Stirling, Perth, and others.

**Wales:** Cardiff, Swansea, Newport, Wrexham, Bridgend, and more.

**Northern Ireland:** Belfast, Derry, Lisburn, Newry, Armagh, Ballymena, and others.

**What if My Town Isn't Listed?**

If your specific town isn't listed, message us anyway via WhatsApp or Telegram. We can often arrange delivery to areas not listed on our site, depending on your location.`,

  'smartwhip-whatsapp-order': `Ordering SmartWhip via WhatsApp or Telegram is the quickest and simplest way to get your N₂O cream chargers delivered. Here's exactly how it works.

**Step 1: Open the Chat**

Click the WhatsApp or Telegram button on any SmartWhip UK page. This will open a pre-filled message with your location already included, so you don't have to type anything.

**Step 2: Send Your Message**

You can customise the message if you like — for example, to specify the quantity you need. Then simply hit send.

**Step 3: We Confirm Your Order**

Our team will respond within minutes to confirm your order, provide pricing, and give you an estimated delivery time.

**Step 4: Delivery**

Your SmartWhip canister will be with you within 30 minutes in most cases. The driver will contact you when they're nearby.

**Payment**

We accept cash on delivery or bank transfer. We'll confirm the payment method when we confirm your order.

**Why WhatsApp or Telegram?**

These channels give us the fastest communication with you. No forms, no accounts, no waiting. Just a direct message and you're done. We're available 7 days a week.`,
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
    alternates: { canonical: `https://smartwhip.org/blog/${slug}` },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()

  const content = blogContent[slug] ?? post.excerpt
  const { whatsappUrl, telegramUrl } = await fetchCheckoutLinks()

  return (
    <Box sx={{ pb: 12 }}>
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
              <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, '&:hover': { color: '#fff' } }}>
                ← Back to Blog
              </Typography>
            </Link>
          </Box>
          <Typography
            variant='h1'
            sx={{ fontWeight: 800, fontSize: { xs: 26, md: 44 }, lineHeight: 1.25, mb: 2 }}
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
        <Typography sx={{ fontSize: 16, lineHeight: 1.9, color: 'text.secondary', mb: 4, whiteSpace: 'pre-line' }}>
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
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component='a'
              href={whatsappUrl}
              target='_blank'
              rel='noopener noreferrer'
              variant='contained'
              sx={{ backgroundColor: '#25D366', color: '#fff', fontWeight: 700, px: 4, borderRadius: 3, '&:hover': { backgroundColor: '#1db854' } }}
            >
              Order via WhatsApp
            </Button>
            <Button
              component='a'
              href={telegramUrl}
              target='_blank'
              rel='noopener noreferrer'
              variant='contained'
              sx={{ backgroundColor: '#229ED9', color: '#fff', fontWeight: 700, px: 4, borderRadius: 3, '&:hover': { backgroundColor: '#1a89be' } }}
            >
              Order via Telegram
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

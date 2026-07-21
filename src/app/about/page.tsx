import type { Metadata } from 'next'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

export const metadata: Metadata = {
  title: 'About SmartWhip UK | Premium N₂O Cream Chargers',
  description:
    'Learn about SmartWhip UK, the leading supplier of 640g SmartWhip N₂O cream chargers across England, Scotland, Wales and Northern Ireland.',
  alternates: { canonical: 'https://smartwhip.org/about' },
}

const stats = [
  { value: '30 min', label: 'Average Delivery Time' },
  { value: '10,000+', label: 'Happy Customers' },
  { value: '4 Countries', label: 'UK-Wide Coverage' },
  { value: '7 Days', label: 'Available Every Week' },
]

export default function AboutPage() {
  return (
    <Box sx={{ pb: 12 }}>
      {/* Hero */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #087ae7 0%, #0550a0 100%)',
          color: '#fff',
          pt: { xs: 14, md: 18 },
          pb: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth='md'>
          <Typography
            variant='h1'
            sx={{ fontWeight: 800, fontSize: { xs: 32, md: 52 }, mb: 2 }}
          >
            About SmartWhip UK
          </Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 20 }, opacity: 0.9 }}>
            The UK&apos;s most trusted supplier of SmartWhip 640g N₂O cream chargers.
          </Typography>
        </Container>
      </Box>

      {/* Stats */}
      <Box sx={{ backgroundColor: 'background.paper', py: 8 }}>
        <Container maxWidth='md'>
          <Grid container spacing={3} justifyContent='center'>
            {stats.map((s) => (
              <Grid size={{ xs: 6, md: 3 }} key={s.label}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant='h2'
                    sx={{ fontWeight: 800, color: 'primary.main', fontSize: { xs: 28, md: 36 } }}
                  >
                    {s.value}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: 14, mt: 0.5 }}>
                    {s.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Story */}
      <Container maxWidth='md' sx={{ mt: 8 }}>
        <Typography variant='h2' sx={{ fontWeight: 700, fontSize: { xs: 24, md: 36 }, mb: 3 }}>
          Our Story
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.9, mb: 3 }}>
          SmartWhip UK was founded with a simple mission: to make premium N₂O cream chargers
          accessible to every home baker, professional kitchen, and hospitality business across
          the United Kingdom. We recognised that quality products, combined with lightning-fast
          delivery, would set a new standard in the market.
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.9, mb: 3 }}>
          Today we serve thousands of customers across England, Scotland, Wales, and Northern
          Ireland. Our same-day, under-30-minute delivery model means you never have to wait
          long to get what you need. We stock only genuine SmartWhip 640g canisters — the most
          powerful and reliable N₂O chargers on the market.
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.9 }}>
          Ordering is straightforward — no accounts, no complicated checkouts. Simply reach
          out via WhatsApp or Telegram and we&apos;ll handle everything from there.
        </Typography>

        <Box sx={{ mt: 6 }}>
          <Typography variant='h3' sx={{ fontWeight: 700, fontSize: { xs: 20, md: 28 }, mb: 3 }}>
            Why SmartWhip?
          </Typography>
          <Grid container spacing={3}>
            {[
              {
                title: 'Genuine Products',
                desc: 'We only sell authentic SmartWhip 640g N₂O canisters — never cheap imitations.',
              },
              {
                title: 'Fast Delivery',
                desc: 'Most orders are delivered within 30 minutes across all major UK towns and cities.',
              },
              {
                title: 'Simple Ordering',
                desc: 'Order via WhatsApp or Telegram. No accounts, no forms — just a quick message.',
              },
              {
                title: 'Trusted by Thousands',
                desc: 'Over 10,000 satisfied customers across the UK trust us for their N₂O needs.',
              },
            ].map((item) => (
              <Grid size={{ xs: 12, sm: 6 }} key={item.title}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: 'background.paper',
                    boxShadow: 1,
                    height: '100%',
                  }}
                >
                  <Typography sx={{ fontWeight: 700, mb: 1 }}>{item.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7 }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}

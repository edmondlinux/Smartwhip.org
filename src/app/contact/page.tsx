import type { Metadata } from 'next'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'

import { fetchCheckoutLinks } from '@/lib/linkmanager'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contact SmartWhip UK | Order via WhatsApp or Telegram',
  description:
    'Get in touch with SmartWhip UK to place your order. Contact us via WhatsApp, Telegram or email for fast N₂O cream charger delivery across the UK.',
  alternates: { canonical: 'https://smartwhip.org/contact' },
}

export default async function ContactPage() {
  const { whatsappUrl: WHATSAPP_URL, telegramUrl: TELEGRAM_URL } = await fetchCheckoutLinks()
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
            Contact Us
          </Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 20 }, opacity: 0.9 }}>
            Ready to order? Reach out via WhatsApp or Telegram for the fastest response.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth='md' sx={{ mt: 8 }}>
        <Grid container spacing={4}>
          {/* WhatsApp */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                p: 4,
                borderRadius: 4,
                backgroundColor: '#25D366',
                color: '#fff',
                textAlign: 'center',
                boxShadow: 3,
              }}
            >
              <Typography variant='h4' sx={{ fontWeight: 800, mb: 1 }}>
                WhatsApp
              </Typography>
              <Typography sx={{ opacity: 0.9, mb: 3, fontSize: 15 }}>
                Message us on WhatsApp to place your order. We typically reply within minutes.
              </Typography>
              <Button
                component='a'
                href={WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
                variant='contained'
                size='large'
                sx={{
                  backgroundColor: '#fff',
                  color: '#25D366',
                  fontWeight: 700,
                  px: 4,
                  borderRadius: 3,
                  '&:hover': { backgroundColor: '#f0f0f0' },
                }}
              >
                Open WhatsApp
              </Button>
            </Box>
          </Grid>

          {/* Telegram */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                p: 4,
                borderRadius: 4,
                backgroundColor: '#229ED9',
                color: '#fff',
                textAlign: 'center',
                boxShadow: 3,
              }}
            >
              <Typography variant='h4' sx={{ fontWeight: 800, mb: 1 }}>
                Telegram
              </Typography>
              <Typography sx={{ opacity: 0.9, mb: 3, fontSize: 15 }}>
                Find us on Telegram. A great option if you prefer a secure messaging channel.
              </Typography>
              <Button
                component='a'
                href={TELEGRAM_URL}
                target='_blank'
                rel='noopener noreferrer'
                variant='contained'
                size='large'
                sx={{
                  backgroundColor: '#fff',
                  color: '#229ED9',
                  fontWeight: 700,
                  px: 4,
                  borderRadius: 3,
                  '&:hover': { backgroundColor: '#f0f0f0' },
                }}
              >
                Open Telegram
              </Button>
            </Box>
          </Grid>

          {/* Email */}
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                p: 4,
                borderRadius: 4,
                backgroundColor: 'background.paper',
                boxShadow: 1,
                textAlign: 'center',
              }}
            >
              <Typography variant='h5' sx={{ fontWeight: 700, mb: 1 }}>
                Email
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 2, fontSize: 15 }}>
                For non-urgent enquiries, you can also email us directly.
              </Typography>
              <Button
                component='a'
                href='mailto:info@smartwhip.org'
                variant='outlined'
                size='large'
                sx={{ borderRadius: 3, fontWeight: 700, px: 4 }}
              >
                info@smartwhip.org
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* Info */}
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant='h3' sx={{ fontWeight: 700, fontSize: { xs: 20, md: 28 }, mb: 2 }}>
            Operating Hours
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.8 }}>
            We are available 7 days a week to take your orders. Delivery is available
            throughout the day across all major UK towns and cities. Response times are
            typically under 5 minutes via WhatsApp or Telegram.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

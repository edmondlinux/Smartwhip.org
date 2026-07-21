'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'

const BRANDS = [
  {
    id: 'smartwhip',
    name: 'SmartWhip',
    image: '/images/smartwhip.jpeg',
    tagline: 'The original 640g professional cream charger',
    badge: 'Best Seller',
    badgeColor: '#087ae7',
  },
  {
    id: 'fastgas',
    name: 'FastGas',
    image: '/images/fastgas.jpeg',
    tagline: 'High-purity N₂O for fast, consistent results',
    badge: 'Popular',
    badgeColor: '#e65c00',
  },
  {
    id: 'cream-deluxe',
    name: 'Cream Deluxe',
    image: '/images/cream-deluxe.jpeg',
    tagline: 'Premium grade cream charger, smooth & reliable',
    badge: 'Premium',
    badgeColor: '#6a1b9a',
  },
  {
    id: 'goldwhip',
    name: 'GoldWhip',
    image: '/images/goldwhip.jpeg',
    tagline: 'Gold standard N₂O for the finest results',
    badge: 'New',
    badgeColor: '#c8a000',
  },
]

const PRICE_SINGLE = '£30'
const PRICE_BOX = '£130'

interface BrandCardProps {
  brand: (typeof BRANDS)[number]
  onOrder: (brandId: string) => void
}

const BrandCard = ({ brand, onOrder }: BrandCardProps) => {
  return (
    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
      <Box
        sx={{
          borderRadius: 4,
          backgroundColor: 'background.paper',
          boxShadow: 2,
          overflow: 'hidden',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.25s',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: 6,
          },
        }}
      >
        {/* Image area */}
        <Box
          sx={{
            position: 'relative',
            backgroundColor: '#f5f8ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pt: 4,
            pb: 3,
            px: 3,
          }}
        >
          <Chip
            label={brand.badge}
            size='small'
            sx={{
              position: 'absolute',
              top: 14,
              right: 14,
              backgroundColor: brand.badgeColor,
              color: '#fff',
              fontWeight: 700,
              fontSize: 11,
            }}
          />
          <Box
            sx={{
              width: 160,
              height: 160,
              position: 'relative',
              borderRadius: 3,
              overflow: 'hidden',
            }}
          >
            <Image
              src={brand.image}
              alt={brand.name}
              fill
              style={{ objectFit: 'cover' }}
              sizes='160px'
            />
          </Box>
        </Box>

        {/* Content */}
        <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant='h3'
            sx={{ fontWeight: 800, fontSize: { xs: 20, md: 22 }, mb: 0.75 }}
          >
            {brand.name}
          </Typography>
          <Typography
            sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.6, mb: 2.5, flex: 1 }}
          >
            {brand.tagline}
          </Typography>

          {/* Pricing */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              mb: 3,
              alignItems: 'flex-end',
              flexWrap: 'wrap',
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 11, color: 'text.disabled', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Single
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: 26, color: 'primary.main', lineHeight: 1 }}>
                {PRICE_SINGLE}
              </Typography>
            </Box>
            <Box
              sx={{
                width: '1px',
                height: 36,
                backgroundColor: 'divider',
              }}
            />
            <Box>
              <Typography sx={{ fontSize: 11, color: 'text.disabled', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Box of 6
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: 26, color: 'text.primary', lineHeight: 1 }}>
                {PRICE_BOX}
              </Typography>
            </Box>
          </Box>

          <Button
            onClick={() => onOrder(brand.id)}
            variant='contained'
            fullWidth
            size='large'
            sx={{
              fontWeight: 700,
              borderRadius: 3,
              py: 1.5,
              fontSize: 15,
              backgroundColor: 'primary.main',
              '&:hover': { backgroundColor: 'primary.dark' },
            }}
          >
            Order {brand.name}
          </Button>
        </Box>
      </Box>
    </Grid>
  )
}

export default function HomeBrands() {
  const router = useRouter()

  const handleOrder = (brandId: string) => {
    router.push(`/order?brand=${brandId}`)
  }

  return (
    <Box
      id='our-brands'
      component='section'
      sx={{
        py: { xs: 8, md: 14 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth='lg'>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Box
            sx={{
              mb: 2,
              borderRadius: 1,
              display: 'inline-block',
              padding: '6px 14px',
              backgroundColor: 'primary.main',
              color: '#fff',
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                letterSpacing: 1,
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              Our Brands
            </Typography>
          </Box>
          <Typography
            variant='h2'
            sx={{
              fontWeight: 800,
              fontSize: { xs: 28, md: 44 },
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            Choose Your Brand
          </Typography>
          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15, md: 18 },
              maxWidth: 580,
              mx: 'auto',
            }}
          >
            We stock four premium 640g N₂O cream charger brands — all at the same great price.
            Select your preferred brand to place an order.
          </Typography>
        </Box>

        {/* Brand Cards */}
        <Grid container spacing={3}>
          {BRANDS.map((brand) => (
            <BrandCard key={brand.id} brand={brand} onOrder={handleOrder} />
          ))}
        </Grid>

        {/* Pricing note */}
        <Box
          sx={{
            mt: 6,
            p: 3,
            borderRadius: 3,
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            textAlign: 'center',
          }}
        >
          <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
            All brands priced at{' '}
            <strong style={{ color: 'inherit' }}>{PRICE_SINGLE} per canister</strong>
            {' '}or{' '}
            <strong style={{ color: 'inherit' }}>{PRICE_BOX} for a box of 6</strong>
            {' '}— delivered fast across the UK via WhatsApp or Telegram.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

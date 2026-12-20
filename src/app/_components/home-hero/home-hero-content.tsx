'use client'

import React, { memo, useEffect, useState } from 'react'

// components
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link } from 'react-scroll'

// assets
import MouseIcon from '@/assets/icons/iconamoon--mouse-light.svg'
import Logo from '@/assets/logo.svg'

// motion
import { motion, AnimatePresence } from 'framer-motion'

const MotionTypography = motion(Typography)

// Hoisted: recreating this inside the component gave the rotation effect a new
// dependency on every render.
const SERVICES_TEXTS = [
  'Same Day Delivery',
  'Delivery All Over The UK',
  'Town Based Vendors',
  'Best Prices',
  'Buy Smartwhip',
  '30 Minute Delivery',
]

const HomeHeroContent = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SERVICES_TEXTS.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Stack
      direction='column'
      sx={{
        position: 'relative',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Stack
        direction='row'
        sx={{
          mb: 2,
          alignItems: 'flex-start',
          justifyContent: 'center',
          minHeight: 28,
        }}
      >
        <Box sx={{ width: 24, height: 'auto', mr: 1.5, mt: '2px' }}>
          <Box component={Logo} />
        </Box>
        <Box>
          <AnimatePresence mode='wait'>
            <MotionTypography
              key={currentIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              sx={(theme) => ({
                fontSize: { xs: 17, md: 18 },
                fontWeight: '600',
                color: theme.palette.primary.main,
              })}
            >
              {SERVICES_TEXTS[currentIndex]}
            </MotionTypography>
          </AnimatePresence>
        </Box>
      </Stack>

      {/*
        The headline and supporting copy are deliberately NOT wrapped in a motion
        element. They are the page's largest contentful paint -- animating them in
        from opacity:0 meant the hero stayed blank until the framer-motion bundle
        had downloaded, parsed and hydrated.
      */}
      <Box sx={{ textAlign: 'center', maxWidth: 820 }}>
        <Typography
          component='h1'
          sx={{
            mb: 4,
            fontSize: { xs: 32, md: 40, lg: 52 },
            lineHeight: 1.3,
            fontWeight: '800',
          }}
        >
          Buy Smartwhip 640g
          <br />
          Same Day Delivery
        </Typography>
        <Typography
          sx={{
            mb: 4,
            color: 'text.secondary',
            fontWeight: 500,
            lineHeight: 2,
            fontSize: { xs: 14, md: 17 },
          }}
        >
          Need Smartwhip fast? Order now via WhatsApp or Telegram and get
          delivery to your postcode in <strong>under 30 minutes</strong>. Prices
          from just £30 each or £130 per case.
          <br />
          UK&apos;s #1 supplier of{' '}
          <strong>SmartWhip, FastGas &amp; Cream Deluxe</strong> 640g Canisters.
          UK-wide coverage, fast, reliable &amp; discreet service.
        </Typography>
      </Box>

      <motion.div
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: 'spring', bounce: 0 }}
      >
        <Box sx={{ mt: '120px', mb: '-120px', textAlign: 'center' }}>
          <Link
            to='home-about'
            offset={0}
            spy={true}
            smooth={true}
            duration={400}
            style={{ display: 'block' }}
          >
            <Box
              component={MouseIcon}
              height={50}
              width={50}
              aria-hidden
              sx={(theme) => ({ color: theme.palette.text.secondary })}
            />
            <Typography
              sx={{
                color: 'text.disabled',
                fontWeight: '500',
                fontSize: 12,
                mt: 1.2,
              }}
            >
              Scroll for more
            </Typography>
          </Link>
        </Box>
      </motion.div>
    </Stack>
  )
}

export default memo(HomeHeroContent)

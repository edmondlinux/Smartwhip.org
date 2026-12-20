'use client'

import React, { memo } from 'react'

// components
import Image from 'next/image'
import Box from '@mui/material/Box'

// motion
import { motion } from 'framer-motion'

// styles
import { animatedDecorations } from './home-hero-decoration.styles'

const HomeHeroDecoration = () => {
  return (
    <Box
      aria-hidden
      sx={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none',
      }}
    >
      {animatedDecorations.map((item, index) => (
        <Box
          key={item.image.imageUrl}
          sx={{
            position: 'absolute',
            ...item.sxRoot,
          }}
        >
          <motion.div
            initial={item.initial}
            animate={item.animate}
            transition={item.transition}
          >
            <Box sx={item.sxImgContainer}>
              <Image
                src={item.image.imageUrl}
                width={item.image.width}
                height={item.image.height}
                sizes={item.image.sizes}
                // Both shots sit above the fold -- without this Next.js lazy-loads
                // them, so they start downloading only after hydration.
                priority={index === 0}
                loading={index === 0 ? 'eager' : 'lazy'}
                quality={72}
                style={{ width: '100%', height: 'auto' }}
                alt=''
              />
            </Box>
          </motion.div>
        </Box>
      ))}
    </Box>
  )
}

export default memo(HomeHeroDecoration)

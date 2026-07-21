'use client'

import React from 'react'
import RouterLink from 'next/link'
import Box from '@mui/material/Box'
import MuiLink from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Theme } from '@mui/material/styles'
import { FooterSectionTitle } from '@/components/footer'

import ArrowIcon from '@/assets/icons/material-symbols--call-made.svg'

const quickLinks = [
  { title: 'Buy in England', slug: '/buy/england/smartwhip-london' },
  { title: 'Buy in Scotland', slug: '/buy/scotland/smartwhip-glasgow' },
  { title: 'Buy in Wales', slug: '/buy/wales/smartwhip-cardiff' },
  { title: 'Buy in N. Ireland', slug: '/buy/northern-ireland/smartwhip-belfast' },
  { title: 'About SmartWhip', slug: '/about' },
]

const FooterServicesLink = () => {
  return (
    <Box sx={{ textAlign: 'left' }}>
      <FooterSectionTitle title='Quick Links' />
      {quickLinks.map((item, index) => (
        <MuiLink
          key={String(index)}
          component={RouterLink}
          href={item.slug}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            textDecoration: 'none',
            color: 'text.primary',
            marginLeft: '-8px',
            height: 32,
            '& svg': {
              transform: 'translateX(-16px)',
              transition: (theme: Theme) =>
                theme.transitions.create(['transform'], { duration: 250 }),
            },
            '& p': {
              ml: 0,
              transform: 'translateX(-8px)',
              transition: (theme: Theme) =>
                theme.transitions.create(['transform'], { duration: 250 }),
            },
            overflow: 'hidden',
            '&:hover': {
              color: 'primary.main',
              textDecorationColor: 'underline',
              textDecoration: 'underline',
              '& svg': {
                transform: 'translateX(0)',
              },
              '& p': {
                transform: 'translateX(0)',
                ml: 0.75,
              },
            },
          }}
        >
          <Box component={ArrowIcon} sx={{ width: 18, height: 18 }} />
          <Typography sx={{ fontWeight: '500' }}>{item.title}</Typography>
        </MuiLink>
      ))}
    </Box>
  )
}

export default FooterServicesLink

import { Theme } from '@emotion/react'
import { SxProps } from '@mui/material'
import { TargetAndTransition, Transition, VariantLabels } from 'framer-motion'

type AnimateDecoration = {
  sxRoot: SxProps<Theme>
  sxImgContainer: SxProps<Theme>
  initial: TargetAndTransition | VariantLabels | boolean
  animate: TargetAndTransition | VariantLabels | boolean
  transition: Transition
  image: {
    imageUrl: string
    width: number
    height: number
    sizes: string
  }
}

/**
 * Hero product shots.
 *
 * Only genuine SmartWhip product imagery belongs here. The agency template this
 * site started from shipped a flowerpot, paperclips, loose papers, marker pens
 * and a smartphone in this array -- roughly 1 MB of above-the-fold PNGs that had
 * nothing to do with the product -- and they have been removed.
 */
export const animatedDecorations: Array<AnimateDecoration> = [
  {
    // Angled canister -- upper left.
    sxRoot: {
      top: { xs: -10, md: 0 },
      left: { xs: -56, md: -10, lg: 10 },
    },
    sxImgContainer: {
      width: { xs: 180, sm: 230, md: 300, lg: 350 },
    },
    initial: { rotate: 10, opacity: 0, scale: 1.15, x: -80 },
    animate: { rotate: 0, opacity: 1, scale: 1, x: 0 },
    transition: {
      delay: 0.2,
      type: 'spring',
      bounce: 0,
    },
    image: {
      imageUrl: '/images/hero/smartwhip-angle.png',
      width: 458,
      height: 309,
      sizes:
        '(max-width: 600px) 180px, (max-width: 900px) 230px, (max-width: 1200px) 300px, 350px',
    },
  },
  {
    // Retail case -- lower right, mirroring the canister across the headline.
    sxRoot: {
      right: { xs: -64, md: -40, lg: -20 },
      bottom: { xs: -30, md: -50, lg: -64 },
    },
    sxImgContainer: {
      width: { xs: 220, sm: 280, md: 380, lg: 450 },
    },
    initial: { rotate: 0, opacity: 0, scale: 1.1, x: 120 },
    animate: { rotate: -28, opacity: 1, scale: 1, x: 0 },
    transition: {
      delay: 0.3,
      type: 'spring',
      bounce: 0,
    },
    image: {
      imageUrl: '/images/hero/smartwhip-box.png',
      width: 500,
      height: 480,
      sizes:
        '(max-width: 600px) 220px, (max-width: 900px) 280px, (max-width: 1200px) 380px, 450px',
    },
  },
]

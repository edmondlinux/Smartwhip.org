'use client'

import React, { useState, useRef, useCallback, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'

import { buildWhatsAppOrderUrl, buildTelegramOrderUrl, WHATSAPP_URL, TELEGRAM_URL } from '@/configs/contact.config'

const BRANDS: Record<string, { name: string; image: string; price: string }> = {
  smartwhip: { name: 'SmartWhip', image: '/images/smartwhip.jpeg', price: '£30 / £130 box of 6' },
  fastgas: { name: 'FastGas', image: '/images/fastgas.jpeg', price: '£30 / £130 box of 6' },
  'cream-deluxe': { name: 'Cream Deluxe', image: '/images/cream-deluxe.jpeg', price: '£30 / £130 box of 6' },
  goldwhip: { name: 'GoldWhip', image: '/images/goldwhip.jpeg', price: '£30 / £130 box of 6' },
}

const UK_POSTCODE_RE = /^[A-Z]{1,2}[0-9][0-9A-Z]?\s*[0-9][A-Z]{2}$/i

interface LocationResult {
  name: string
  displayName: string
  countrySlug: string
  isDynamic?: boolean
}

const SearchIcon = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <circle cx='11' cy='11' r='8' />
    <path d='m21 21-4.35-4.35' />
  </svg>
)

const LocationIcon = () => (
  <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' />
    <circle cx='12' cy='10' r='3' />
  </svg>
)

async function searchLocations(query: string): Promise<LocationResult[]> {
  const trimmed = query.trim()
  if (trimmed.length < 2) return []

  if (UK_POSTCODE_RE.test(trimmed)) {
    try {
      const postcode = trimmed.replace(/\s+/g, '').toUpperCase()
      const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`)
      if (res.ok) {
        const data = await res.json()
        if (data.status === 200 && data.result) {
          const r = data.result
          const townName = r.admin_district || r.parish || r.admin_ward || r.parliamentary_constituency || trimmed
          const countryRaw: string = (r.country || '').toLowerCase()
          let countrySlug = 'england'
          if (countryRaw.includes('scotland')) countrySlug = 'scotland'
          else if (countryRaw.includes('wales')) countrySlug = 'wales'
          else if (countryRaw.includes('northern ireland')) countrySlug = 'northern-ireland'

          return [
            {
              name: townName,
              displayName: `${townName} (${postcode})`,
              countrySlug,
              isDynamic: false,
            },
          ]
        }
      }
    } catch {}
    return []
  }

  try {
    const res = await fetch(`/api/search-towns?q=${encodeURIComponent(trimmed)}`)
    if (!res.ok) return []
    const data: Array<{ name: string; slug: string; country: string; countrySlug: string; isDynamic?: boolean }> = await res.json()
    return data.map((d) => ({
      name: d.name,
      displayName: d.name,
      countrySlug: d.countrySlug,
      isDynamic: d.isDynamic,
    }))
  } catch {
    return []
  }
}

function OrderPageInner() {
  const searchParams = useSearchParams()
  const rawBrand = searchParams.get('brand') ?? 'smartwhip'
  const brand = BRANDS[rawBrand] ? rawBrand : 'smartwhip'
  const brandInfo = BRANDS[brand]

  const [search, setSearch] = useState('')
  const [results, setResults] = useState<LocationResult[]>([])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [checkoutBaseUrls, setCheckoutBaseUrls] = useState({
    whatsappUrl: WHATSAPP_URL,
    telegramUrl: TELEGRAM_URL,
  })

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const fetchLocations = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setResults([])
      setDropdownOpen(false)
      return
    }
    setLoading(true)
    try {
      const res = await searchLocations(q)
      setResults(res)
      setDropdownOpen(res.length > 0)
      setHighlightedIndex(-1)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearch(val)
    setSelectedLocation(null)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchLocations(val), 300)
  }

  const handleSelect = (loc: LocationResult) => {
    setSelectedLocation(loc)
    setSearch(loc.displayName)
    setDropdownOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!dropdownOpen) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightedIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightedIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (highlightedIndex >= 0 && results[highlightedIndex]) {
        handleSelect(results[highlightedIndex])
      }
    } else if (e.key === 'Escape') {
      setDropdownOpen(false)
    }
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    fetch('/api/checkout-links')
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (data?.whatsappUrl || data?.telegramUrl) {
          setCheckoutBaseUrls({
            whatsappUrl: data.whatsappUrl ?? WHATSAPP_URL,
            telegramUrl: data.telegramUrl ?? TELEGRAM_URL,
          })
        }
      })
      .catch(() => {})
  }, [])

  const whatsappUrl = selectedLocation
    ? buildWhatsAppOrderUrl(selectedLocation.displayName, checkoutBaseUrls.whatsappUrl)
    : null
  const telegramUrl = selectedLocation
    ? buildTelegramOrderUrl(selectedLocation.displayName, checkoutBaseUrls.telegramUrl)
    : null

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>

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
        <Container maxWidth='sm'>
          <Typography
            variant='overline'
            sx={{ letterSpacing: 2, opacity: 0.8, display: 'block', mb: 1 }}
          >
            Place Your Order
          </Typography>
          <Typography
            variant='h1'
            sx={{ fontWeight: 800, fontSize: { xs: 30, md: 48 }, lineHeight: 1.2, mb: 2 }}
          >
            Order {brandInfo.name}
          </Typography>
          <Typography sx={{ fontSize: { xs: 15, md: 18 }, opacity: 0.88 }}>
            Search your town, city or postcode below to get started
          </Typography>
        </Container>
      </Box>

      {/* Main card */}
      <Container maxWidth='sm' sx={{ mt: { xs: -4, md: -6 }, mb: 10, position: 'relative', zIndex: 2 }}>
        <Paper
          elevation={4}
          sx={{ borderRadius: 4 }}
        >
          {/* Brand strip */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 3,
              borderBottom: '1px solid',
              borderColor: 'divider',
              backgroundColor: 'background.paper',
              borderRadius: '16px 16px 0 0',
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                position: 'relative',
                borderRadius: 2,
                overflow: 'hidden',
                flexShrink: 0,
                boxShadow: 1,
              }}
            >
              <Image
                src={brandInfo.image}
                alt={brandInfo.name}
                fill
                style={{ objectFit: 'cover' }}
                sizes='64px'
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 800, fontSize: 18 }}>{brandInfo.name} 640g N₂O</Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: 13 }}>
                {brandInfo.price}
              </Typography>
            </Box>
            <Link href='/order' style={{ textDecoration: 'none' }}>
              <Typography sx={{ fontSize: 12, color: 'primary.main', fontWeight: 600, cursor: 'pointer' }}>
                Change brand
              </Typography>
            </Link>
          </Box>

          {/* Search */}
          <Box sx={{ p: 3, backgroundColor: 'background.paper' }}>
            <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 2 }}>
              Where should we deliver?
            </Typography>

            <Box ref={wrapperRef} sx={{ position: 'relative' }}>
              <TextField
                value={search}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onFocus={() => { if (results.length > 0) setDropdownOpen(true) }}
                placeholder='Town, city or postcode (e.g. Manchester or SW1A 1AA)'
                variant='outlined'
                fullWidth
                autoComplete='off'
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position='start'>
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    endAdornment: loading ? (
                      <InputAdornment position='end'>
                        <CircularProgress size={16} />
                      </InputAdornment>
                    ) : null,
                  },
                }}
              />

              {/* Dropdown */}
              {dropdownOpen && results.length > 0 && (
                <Paper
                  elevation={6}
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    mt: 0.5,
                    zIndex: 1300,
                    borderRadius: 2,
                    overflow: 'hidden',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  {results.map((loc, idx) => (
                    <Box
                      key={`${loc.countrySlug}-${loc.name}-${idx}`}
                      onMouseDown={() => handleSelect(loc)}
                      sx={{
                        px: 2,
                        py: 1.5,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        backgroundColor: highlightedIndex === idx ? 'action.hover' : 'background.paper',
                        borderBottom: idx < results.length - 1 ? '1px solid' : 'none',
                        borderColor: 'divider',
                        '&:hover': { backgroundColor: 'action.hover' },
                      }}
                    >
                      <Box sx={{ color: 'text.disabled', display: 'flex' }}>
                        <LocationIcon />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                          {loc.displayName}
                        </Typography>
                        {loc.isDynamic && (
                          <Typography sx={{ fontSize: 11, color: 'primary.main', fontWeight: 600 }}>
                            Available for delivery
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Paper>
              )}
            </Box>

            {/* Hint */}
            {!selectedLocation && (
              <Typography sx={{ fontSize: 12, color: 'text.disabled', mt: 1.5 }}>
                Supports UK town names, city names and postcodes
              </Typography>
            )}
          </Box>

          {/* Order buttons — shown after location is selected */}
          {selectedLocation && (
            <>
              <Divider />
              <Box sx={{ p: 3, backgroundColor: 'background.paper' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Box sx={{ color: 'success.main', display: 'flex' }}>
                    <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                      <path d='M20 6L9 17l-5-5' />
                    </svg>
                  </Box>
                  <Typography sx={{ fontWeight: 600, fontSize: 14, color: 'success.main' }}>
                    Delivering to {selectedLocation.name}
                  </Typography>
                </Box>

                <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 2 }}>
                  How would you like to place your order?
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    component='a'
                    href={whatsappUrl!}
                    target='_blank'
                    rel='noopener noreferrer'
                    variant='contained'
                    fullWidth
                    size='large'
                    sx={{
                      backgroundColor: '#25D366',
                      color: '#fff',
                      fontWeight: 700,
                      py: 1.75,
                      borderRadius: 3,
                      fontSize: 16,
                      '&:hover': { backgroundColor: '#1db854' },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <svg width='22' height='22' viewBox='0 0 24 24' fill='currentColor'>
                        <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z' />
                      </svg>
                      Order via WhatsApp
                    </Box>
                  </Button>

                  <Button
                    component='a'
                    href={telegramUrl!}
                    target='_blank'
                    rel='noopener noreferrer'
                    variant='contained'
                    fullWidth
                    size='large'
                    sx={{
                      backgroundColor: '#229ED9',
                      color: '#fff',
                      fontWeight: 700,
                      py: 1.75,
                      borderRadius: 3,
                      fontSize: 16,
                      '&:hover': { backgroundColor: '#1a89be' },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <svg width='22' height='22' viewBox='0 0 24 24' fill='currentColor'>
                        <path d='M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z' />
                      </svg>
                      Order via Telegram
                    </Box>
                  </Button>
                </Box>

                <Typography sx={{ fontSize: 12, color: 'text.disabled', textAlign: 'center', mt: 2 }}>
                  Your order details will be pre-filled — just confirm and send
                </Typography>
              </Box>
            </>
          )}
        </Paper>

        {/* Other brands */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography sx={{ fontSize: 14, color: 'text.secondary', mb: 2 }}>
            Want a different brand?
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
            {Object.entries(BRANDS)
              .filter(([id]) => id !== brand)
              .map(([id, b]) => (
                <Chip
                  key={id}
                  label={b.name}
                  component='a'
                  href={`/order?brand=${id}`}
                  clickable
                  variant='outlined'
                  sx={{ fontWeight: 600 }}
                />
              ))}
          </Box>
        </Box>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Link href='/' style={{ textDecoration: 'none' }}>
            <Typography sx={{ fontSize: 13, color: 'text.disabled', '&:hover': { color: 'primary.main' } }}>
              ← Back to home
            </Typography>
          </Link>
        </Box>
      </Container>
    </Box>
  )
}

export default function OrderPage() {
  return (
    <Suspense>
      <OrderPageInner />
    </Suspense>
  )
}

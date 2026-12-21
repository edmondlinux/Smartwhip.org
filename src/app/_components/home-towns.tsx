'use client'

import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import CircularProgress from '@mui/material/CircularProgress'

const SearchIcon = () => (
  <svg
    width='20'
    height='20'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
  >
    <circle cx='11' cy='11' r='8' />
    <path d='m21 21-4.35-4.35' />
  </svg>
)

import { getAllTowns, COUNTRIES, type TownWithCountry } from '@/lib/towns'
import {
  BUY_OPTIONS,
  PRICE_SINGLE,
  PRICE_CASE,
  CASE_SIZE,
} from '@/constants/product'

// Every card shows the same cylinder, so the browser downloads it once and
// serves the remaining cards from cache.
const CARD_IMAGE = BUY_OPTIONS[0].image

const ALL_TOWNS = getAllTowns()

const COUNTRY_COLORS: Record<string, string> = {
  england: '#087ae7',
  scotland: '#002c7d',
  wales: '#c8102e',
  'northern-ireland': '#006847',
}

const TownCard = ({ town }: { town: TownWithCountry }) => {
  const color = COUNTRY_COLORS[town.countrySlug] ?? '#087ae7'
  return (
    <Grid size={{ xs: 6, sm: 4, md: 3 }}>
      <Link
        href={`/buy/${town.countrySlug}/${town.slug}`}
        style={{ textDecoration: 'none' }}
      >
        <Box
          sx={{
            borderRadius: 3,
            backgroundColor: 'background.paper',
            boxShadow: 1,
            cursor: 'pointer',
            transition: 'all 0.2s',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid transparent',
            '&:hover': {
              transform: 'translateY(-3px)',
              boxShadow: 3,
              borderColor: color,
            },
          }}
        >
          {/* Product shot — the cards previously carried no image of what is
              actually being sold. */}
          <Box
            sx={{
              position: 'relative',
              backgroundColor: 'rgba(8,122,231,0.06)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              py: 1.5,
            }}
          >
            <Image
              src={CARD_IMAGE.src}
              width={CARD_IMAGE.width}
              height={CARD_IMAGE.height}
              alt={`SmartWhip 640g cream charger delivered in ${town.name}`}
              sizes='(max-width: 600px) 45vw, (max-width: 900px) 30vw, 220px'
              style={{ width: 'auto', height: 104, objectFit: 'contain' }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: color,
              }}
            />
          </Box>

          <Box
            sx={{
              p: 1.75,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: 0.25,
              flexGrow: 1,
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: { xs: 13, md: 15 },
                lineHeight: 1.3,
                color: 'text.primary',
              }}
            >
              SmartWhip {town.name}
            </Typography>
            <Typography sx={{ fontSize: 10, color: 'text.disabled', mb: 0.75 }}>
              {town.country}
            </Typography>

            <Box sx={{ mt: 'auto' }}>
              <Typography
                sx={{
                  fontSize: { xs: 15, md: 17 },
                  fontWeight: 800,
                  color: 'primary.main',
                  lineHeight: 1.2,
                }}
              >
                {PRICE_SINGLE}
                <Typography
                  component='span'
                  sx={{
                    fontSize: 10,
                    fontWeight: 500,
                    color: 'text.disabled',
                    ml: 0.5,
                  }}
                >
                  per cylinder
                </Typography>
              </Typography>
              <Typography
                sx={{ fontSize: 11, color: 'text.secondary', fontWeight: 600 }}
              >
                {PRICE_CASE} for a case of {CASE_SIZE}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Link>
    </Grid>
  )
}

export default function HomeTowns() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [activeCountry, setActiveCountry] = useState<string | null>(null)
  const [dropdownItems, setDropdownItems] = useState<TownWithCountry[]>([])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    let towns = ALL_TOWNS
    if (activeCountry) {
      towns = towns.filter((t) => t.countrySlug === activeCountry)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      towns = towns.filter((t) => t.name.toLowerCase().includes(q))
    }
    return towns
  }, [search, activeCountry])

  const fetchDropdown = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setDropdownItems([])
      setDropdownOpen(false)
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/search-towns?q=${encodeURIComponent(q)}`)
      const data: TownWithCountry[] = await res.json()
      setDropdownItems(data)
      setDropdownOpen(data.length > 0)
      setHighlightedIndex(-1)
    } catch {
      setDropdownItems([])
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearch(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchDropdown(val), 280)
  }

  const handleSelect = (town: TownWithCountry) => {
    setDropdownOpen(false)
    setSearch('')
    router.push(`/buy/${town.countrySlug}/${town.slug}`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!dropdownOpen) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightedIndex((i) => Math.min(i + 1, dropdownItems.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightedIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (highlightedIndex >= 0 && dropdownItems[highlightedIndex]) {
        handleSelect(dropdownItems[highlightedIndex])
      }
    } else if (e.key === 'Escape') {
      setDropdownOpen(false)
    }
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <Box
      id='search'
      component='section'
      sx={{
        py: { xs: 8, md: 14 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth='lg'>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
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
              UK-Wide Delivery
            </Typography>
          </Box>
          <Typography
            variant='h2'
            sx={{
              fontWeight: 800,
              fontSize: { xs: 26, md: 42 },
              lineHeight: 1.25,
              mb: 2,
            }}
          >
            Find SmartWhip Near You
          </Typography>
          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15, md: 18 },
              maxWidth: 600,
              mx: 'auto',
              mb: 4,
            }}
          >
            We deliver SmartWhip 640g N₂O to major towns and cities across
            England, Scotland, Wales and Northern Ireland. Search for your area
            below.
          </Typography>

          {/* Search with Dropdown */}
          <Box
            ref={wrapperRef}
            sx={{ position: 'relative', maxWidth: 480, mx: 'auto', mb: 3 }}
          >
            <TextField
              value={search}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                if (dropdownItems.length > 0) setDropdownOpen(true)
              }}
              placeholder='Search any UK town or city...'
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

            {dropdownOpen && dropdownItems.length > 0 && (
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
                {dropdownItems.map((town, idx) => {
                  const color = COUNTRY_COLORS[town.countrySlug] ?? '#087ae7'
                  return (
                    <Box
                      key={`${town.countrySlug}-${town.slug}`}
                      onMouseDown={() => handleSelect(town)}
                      sx={{
                        px: 2,
                        py: 1.25,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        backgroundColor:
                          highlightedIndex === idx
                            ? 'action.hover'
                            : 'background.paper',
                        borderBottom:
                          idx < dropdownItems.length - 1 ? '1px solid' : 'none',
                        borderColor: 'divider',
                        '&:hover': { backgroundColor: 'action.hover' },
                      }}
                    >
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: color,
                          flexShrink: 0,
                        }}
                      />
                      <Box sx={{ flex: 1, textAlign: 'left' }}>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: 14,
                            lineHeight: 1.2,
                          }}
                        >
                          SmartWhip {town.name}
                        </Typography>
                        <Typography
                          sx={{ fontSize: 11, color: 'text.disabled' }}
                        >
                          {town.country}
                          {town.isDynamic ? ' · Available for delivery' : ''}
                        </Typography>
                      </Box>
                      {town.isDynamic && (
                        <Typography
                          sx={{
                            fontSize: 10,
                            color: 'primary.main',
                            fontWeight: 600,
                          }}
                        >
                          NEW
                        </Typography>
                      )}
                    </Box>
                  )
                })}
              </Paper>
            )}
          </Box>

          {/* Country filters */}
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <Chip
              label='All UK'
              onClick={() => setActiveCountry(null)}
              variant={activeCountry === null ? 'filled' : 'outlined'}
              color={activeCountry === null ? 'primary' : 'default'}
              sx={{ fontWeight: 600 }}
            />
            {Object.entries(COUNTRIES).map(([slug, { label }]) => (
              <Chip
                key={slug}
                label={label}
                onClick={() =>
                  setActiveCountry(activeCountry === slug ? null : slug)
                }
                variant={activeCountry === slug ? 'filled' : 'outlined'}
                color={activeCountry === slug ? 'primary' : 'default'}
                sx={{ fontWeight: 600 }}
              />
            ))}
          </Box>
        </Box>

        {/* Stats */}
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            justifyContent: 'center',
            mb: 5,
            flexWrap: 'wrap',
          }}
        >
          <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
            <strong>{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'location' : 'locations'} found
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
            <strong>{ALL_TOWNS.length}</strong> towns across the UK
          </Typography>
        </Box>

        {/* Grid */}
        {filtered.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography sx={{ color: 'text.secondary', fontSize: 16 }}>
              No towns found for &quot;{search}&quot; — use the search bar above
              to find any UK town.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {filtered.map((town) => (
              <TownCard key={`${town.countrySlug}-${town.slug}`} town={town} />
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import { posts } from './posts-data'

export const metadata: Metadata = {
  title: 'SmartWhip UK Blog | N₂O Tips, News & Guides',
  description:
    'Read the SmartWhip UK blog for expert tips on N₂O cream chargers, usage guides, news and updates from the UK\'s leading SmartWhip supplier.',
  alternates: { canonical: 'https://smartwhip.org/blog' },
}

export default function BlogPage() {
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
            SmartWhip UK Blog
          </Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 20 }, opacity: 0.9 }}>
            Tips, guides and news about SmartWhip N₂O cream chargers.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth='lg' sx={{ mt: 8 }}>
        <Grid container spacing={4}>
          {posts.map((post) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={post.slug}>
              <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: 'background.paper',
                    boxShadow: 1,
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 3,
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'inline-block',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      backgroundColor: 'primary.main',
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontSize: 11, fontWeight: 600, letterSpacing: 1 }}>
                      BLOG
                    </Typography>
                  </Box>
                  <Typography
                    variant='h5'
                    sx={{ fontWeight: 700, fontSize: { xs: 16, md: 18 }, mb: 1.5, lineHeight: 1.4 }}
                  >
                    {post.title}
                  </Typography>
                  <Typography
                    sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7, mb: 2 }}
                  >
                    {post.excerpt}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Typography sx={{ color: 'text.disabled', fontSize: 12 }}>{post.date}</Typography>
                    <Typography sx={{ color: 'text.disabled', fontSize: 12 }}>{post.readTime}</Typography>
                  </Box>
                </Box>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

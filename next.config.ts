import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // MUI and react-use re-export everything from their package roots, so a single
  // `import { Box } from '@mui/material'` pulls the whole library into the client
  // bundle. This rewrites those to per-module imports at build time.
  experimental: {
    optimizePackageImports: [
      '@mui/material',
      '@mui/system',
      'react-use',
      'framer-motion',
    ],
  },
  images: {
    // Serve AVIF/WebP instead of the source PNGs -- the hero product shots are
    // ~435 KB of PNG and compress to a fraction of that.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  productionBrowserSourceMaps: false,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.smartwhip.org' }],
        destination: 'https://smartwhip.org/:path*',
        permanent: true,
      },
    ]
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            svgoConfig: {
              plugins: [
                {
                  name: 'preset-default',
                  params: {
                    overrides: {
                      removeViewBox: false,
                    },
                  },
                },
                // Must be listed alongside preset-default, not inside its
                // overrides -- SVGO warned about this on every SVG it processed.
                'removeDimensions',
              ],
            },
            dimensions: false, // Remove width/height from SVG
          },
        },
      ],
    })
    return config
  },
}

export default nextConfig

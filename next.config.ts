import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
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
                      removeDimensions: true,
                    },
                  },
                },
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

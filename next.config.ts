import type { NextConfig } from 'next'

// GitHub Pages project URL; set MEDRIX_BASE_PATH='' for a custom domain.
const basePath = process.env.MEDRIX_BASE_PATH ?? '/medrix-teste-'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    loader: 'custom',
    loaderFile: './imageLoader.ts',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig

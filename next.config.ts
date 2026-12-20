import type { NextConfig } from 'next'

const isDev = process.env.NODE_ENV === 'development'

const nextConfig: NextConfig = {
  // Production builds are a fully static site in ./out (no server needed).
  // `next dev` keeps a server so the /admin editor can save content locally.
  ...(isDev ? {} : { output: 'export' as const }),
  images: { unoptimized: true },
  // Files named *.dev.tsx / *.dev.ts (the admin page and its save API)
  // only exist when running `npm run dev`; they are left out of the build.
  pageExtensions: isDev ? ['dev.tsx', 'dev.ts', 'tsx', 'ts'] : ['tsx', 'ts'],
}

export default nextConfig

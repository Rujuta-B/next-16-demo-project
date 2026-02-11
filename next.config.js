/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable caching for Server Components (Partial Prerendering)
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: '**.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;

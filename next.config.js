/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    prerenderEarlyExit: false,
  },
};

module.exports = nextConfig;
// Force build and cleanup verification
// Force build and cleanup verification

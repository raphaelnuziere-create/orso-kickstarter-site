/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'orso-story.com'],
    unoptimized: false,
  },
}

module.exports = nextConfig
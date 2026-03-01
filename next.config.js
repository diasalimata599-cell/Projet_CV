/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // autoriser les images locales (public/) — configuration minimale
    domains: [],
  },
}

module.exports = nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Enable the App Router (src/app directory)
    appDir: true,
  },
};

module.exports = nextConfig;
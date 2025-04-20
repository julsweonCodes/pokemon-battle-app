/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    swcMinify: true,
    swcLoader: true,
  },
  webpack(config) {
    config.optimization.minimize = true;
    return config;
  },
};

module.exports = nextConfig; 
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },
  webpack: (config) => {
    // Required for react-pdf canvas dependency
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default withNextIntl(nextConfig);

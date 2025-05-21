import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    devIndicators: false,
    experimental: {
        authInterrupts: true,
    },
 images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5193',
        pathname: '/**',
      },
    ],
  },
};


const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

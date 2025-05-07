import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    devIndicators: false,
    experimental: {
        authInterrupts: true,
    },

};


const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

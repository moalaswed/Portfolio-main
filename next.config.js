/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ['@react-email/render'],
    devIndicators: false,
    async redirects() {
        return ['/education', '/more'].map((source) => ({
            source,
            destination: '/',
            permanent: true,
        }));
    },
};

module.exports = nextConfig;

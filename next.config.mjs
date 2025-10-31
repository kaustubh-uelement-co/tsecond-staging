/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/legal', destination: '/Legal', permanent: false },
      { source: '/terms', destination: '/Terms', permanent: false },
      { source: '/products/:path*', destination: '/Products/:path*', permanent: false },
      { source: '/products', destination: '/Products', permanent: false },
      { source: '/solutions/:path*', destination: '/Solutions/:path*', permanent: false },
      { source: '/solutions', destination: '/Solutions', permanent: false },
    ];
  },
};

export default nextConfig;



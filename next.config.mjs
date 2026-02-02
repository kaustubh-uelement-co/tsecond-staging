/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.PUBLIC_HOSTNAME|| "tsecond.ai",
      },
    ],
  },
};

export default nextConfig;

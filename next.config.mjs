const trimTrailingSlash = (value) =>
  typeof value === "string" ? value.replace(/\/+$/, "") : value;

const backendApiBase =
  trimTrailingSlash(
    process.env.BACKEND_API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL,
  ) || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tsecondtest.thedigitaldrift.in",
      },
    ],
  },

  async rewrites() {
    if (!backendApiBase) return [];

    return [
      {
        source: "/api/:path*",
        destination: `${backendApiBase}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

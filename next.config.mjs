/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
  async redirects() {
    return [
      // Old slug kept as a 301 so any existing links and signals move to the
      // keyword-aligned URL.
      {
        source: "/access",
        destination: "/nuance-labs-access",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;

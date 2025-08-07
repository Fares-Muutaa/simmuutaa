// next.config.js
/** @type {import('next').NextConfig} */
const { withContentlayer } = require("next-contentlayer");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // experimental: {
  //     serverActions: true,
  // },
  reactStrictMode: false,
  swcMinify: true,
  images: {
    domains: [
      "public.blob.vercel-storage.com",
    ],
  },
  transpilePackages: ["ui"],
  redirects: async () => {
    return [
      {
        source: "/",
        destination: "/dashboard",
        permanent: true,
      },
    ];
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
};

module.exports = withContentlayer(nextConfig);

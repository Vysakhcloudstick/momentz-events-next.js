/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "strapi.momentzevents.com.au",
      }
    ],
  },
  async headers() {
    return [
      {
        source: "/(cart|checkout|order-success)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Consolidated into one honest regional hub page — these three were
      // near-identical templated content (city name swapped) with no real
      // per-city differentiation, a duplicate-content risk. Anchor fragments
      // (#holy-communion etc.) carry through automatically since the browser
      // preserves them when the redirect target has none of its own.
      {
        source: "/services/gold-coast",
        destination: "/services/regional-qld",
        permanent: true,
      },
      {
        source: "/services/sunshine-coast",
        destination: "/services/regional-qld",
        permanent: true,
      },
      {
        source: "/services/toowoomba",
        destination: "/services/regional-qld",
        permanent: true,
      },
      // Legacy WordPress/WooCommerce URLs — traffic audit finding #5. These
      // still show up in search results but 404 live post-migration, burning
      // whatever link equity/rankings they earned. No Search Console export
      // was available to map exact old-product-slug -> new-hire-slug pairs,
      // so this redirects the whole old URL space to its closest live
      // equivalent instead of leaving it to 404 outright.
      {
        source: "/products",
        destination: "/hire",
        permanent: true,
      },
      {
        source: "/products/:path*",
        destination: "/hire",
        permanent: true,
      },
      {
        source: "/product/:path*",
        destination: "/hire",
        permanent: true,
      },
      {
        source: "/product-category/:path*",
        destination: "/hire",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;  
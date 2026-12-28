// Old product links that were published with IDs 28 higher than the database
// (/product-view/85 is product 57). Old IDs 29-57 and 60 are missing on purpose: they
// belong to real products. The database never assigns IDs up to 100 to new products
// (backend migration 0014), so these redirects are safe to keep forever.
const OLD_PRODUCT_IDS = [58, ...Array.from({ length: 25 }, (_, i) => 61 + i)];

const oldProductRedirects = [
  ...OLD_PRODUCT_IDS.map((oldId) => ({
    source: `/product-view/${oldId}`,
    destination: `/product-view/${oldId - 28}`,
    statusCode: 301,
  })),
  // This ring set is no longer sold.
  {
    source: '/product-view/59',
    destination: '/category/traditional-jewellery',
    statusCode: 301,
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  reactStrictMode: true,
  // Builds may wait for the sleeping backend to wake (see src/lib/catalog.js).
  staticPageGenerationTimeout: 180,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/(sitemap.xml|sitemap-products.xml|robots.txt)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/(about|contact|faq|sell|privacy-policy|terms|shipping-policy|return-policy)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=60, s-maxage=300, stale-while-revalidate=300',
          },
        ],
      },
      {
        source: '/product',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=60, s-maxage=300, stale-while-revalidate=300',
          },
        ],
      },
      {
        source: '/(category|product-view)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=60, s-maxage=300, stale-while-revalidate=300',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...oldProductRedirects,
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.eacyclic.com',
          },
        ],
        destination: 'https://eacyclic.com/:path*',
        statusCode: 301,
      },
      {
        source: '/sell',
        destination: '/contact',
        statusCode: 302,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/sitemap-products.xml',
        destination: '/sitemap.xml',
      },
    ];
  },
};

export default nextConfig;

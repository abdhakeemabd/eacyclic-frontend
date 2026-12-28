/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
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
            value: 'public, max-age=60, s-maxage=1800, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/product',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=60, s-maxage=1800, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/(category|product-view)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=60, s-maxage=1800, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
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

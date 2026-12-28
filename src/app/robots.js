import { SITE_URL } from '@/lib/seo';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/product',
          '/product-view/',
          '/category/',
          '/about',
          '/contact',
          '/faq',
          '/privacy-policy',
          '/terms',
          '/shipping-policy',
          '/return-policy',
          // '/sell',
        ],
        disallow: [
          '/admin',
          '/admin/',
          '/checkout',
          '/cart',
          '/profile',
          '/wishlist',
          '/orders',
          '/order-status',
          '/product?search=',
        ],
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`],
    host: SITE_URL,
  };
}

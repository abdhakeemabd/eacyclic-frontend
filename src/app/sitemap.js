import { getServerCatalog, getCategoriesFromProducts } from '@/lib/catalog';
import { SITE_URL, toAbsoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

export default async function sitemap() {
  const products = await getServerCatalog();
  const categories = getCategoriesFromProducts(products);
  const now = new Date();

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/product`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/shipping-policy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/return-policy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Temporarily hidden
    // {
    //   url: `${SITE_URL}/sell`,
    //   lastModified: now,
    //   changeFrequency: 'monthly',
    //   priority: 0.7,
    // },
  ];

  const categoryRoutes = categories.map((cat) => ({
    url: `${SITE_URL}/category/${encodeURIComponent(cat.slug)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const productRoutes = products.map((product) => {
    const imgUrl = toAbsoluteUrl(product.image_url || product.image || product.gallery?.[0]);
    const validImage = imgUrl && imgUrl.startsWith('https://') ? [imgUrl] : undefined;
    const modified = product.created_at ? new Date(product.created_at) : now;
    return {
      url: `${SITE_URL}/product-view/${product.id}`,
      lastModified: Number.isNaN(modified.getTime()) ? now : modified,
      changeFrequency: 'weekly',
      priority: 0.8,
      ...(validImage ? { images: validImage } : {}),
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}

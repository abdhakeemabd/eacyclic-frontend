import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import ProductBanner from '@/component/product-banner';
import Products from '@/component/products';
import JsonLd from '@/components/providers/JsonLd';
import { getServerCatalog, getCategoriesFromProducts } from '@/lib/catalog';
import {
  SITE_URL,
  DEFAULT_IMAGE,
  slugifyCategory,
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
} from '@/lib/seo';

export const revalidate = 300;

export async function generateMetadata({ searchParams }) {
  const sp = (await searchParams) || {};
  const search = typeof sp.search === 'string' ? sp.search.trim() : '';

  if (search) {
    return {
      title: `Search results for "${search}"`,
      description: `Find "${search}" on Eacyclic (eacyclic.com). Shop home essentials, utilities, furniture & lifestyle picks with Cash on Delivery across Kerala & India.`,
      robots: {
        index: false,
        follow: true,
      },
      alternates: {
        canonical: `${SITE_URL}/product`,
      },
    };
  }

  return {
    title: 'Shop All Products Online – Best Price in Kerala & India',
    description:
      'Browse all products on Eacyclic (eacyclic.com). Best deals on home decor, kitchen utilities, furniture, appliances, perfumes, traditional jewellery & toys with Cash on Delivery across Kerala & India.',
    keywords: [
      'Eacyclic products',
      'buy online Kerala',
      'online shopping Malappuram',
      'home decor India',
      'kitchen organizers online',
      'home utilities cash on delivery',
      'furniture Kerala',
    ],
    alternates: {
      canonical: `${SITE_URL}/product`,
      languages: {
        'en-IN': `${SITE_URL}/product`,
        'x-default': `${SITE_URL}/product`,
      },
    },
    openGraph: {
      title: 'Shop All Products Online – Best Price in Kerala & India | Eacyclic',
      description:
        'Browse curated home decor, kitchen organizers, furniture, appliances & everyday finds at Eacyclic with Cash on Delivery across India.',
      url: `${SITE_URL}/product`,
      type: 'website',
      images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic Products Catalogue' }],
    },
  };
}

export default async function ProductsPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const categoryParam = typeof sp.category === 'string' ? sp.category.trim() : '';
  const searchParam = typeof sp.search === 'string' ? sp.search.trim() : '';

  // Clean SEO redirect: /product?category=Home+Decor -> /category/home-decor
  if (categoryParam && !searchParam) {
    const slug = slugifyCategory(categoryParam);
    if (slug) {
      redirect(`/category/${encodeURIComponent(slug)}`);
    }
  }

  const products = await getServerCatalog();
  const categories = getCategoriesFromProducts(products);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/product' },
  ]);
  const itemListSchema = buildItemListJsonLd('All Products on Eacyclic', products);

  return (
    <main>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={itemListSchema} />
      <ProductBanner />

      {/* Crawlable category links strip for Googlebot internal linking */}
      <nav aria-label="Product categories" className="sr-only">
        <ul>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
        <Products initialSearch={searchParam} />
      </Suspense>
    </main>
  );
}

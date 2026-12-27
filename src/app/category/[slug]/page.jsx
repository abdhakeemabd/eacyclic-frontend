import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Products from '@/component/products';
import JsonLd from '@/components/providers/JsonLd';
import { getServerCatalog, getCategoriesFromProducts, getLocalCatalog } from '@/lib/catalog';
import {
  SITE_URL,
  DEFAULT_IMAGE,
  toAbsoluteUrl,
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
} from '@/lib/seo';

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const localProducts = getLocalCatalog();
  const categories = getCategoriesFromProducts(localProducts);
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const products = await getServerCatalog();
  const categories = getCategoriesFromProducts(products);
  const category = categories.find((c) => c.slug === decodeURIComponent(slug).toLowerCase());

  if (!category) {
    return {
      title: 'Category Not Found',
      robots: { index: false, follow: false },
    };
  }

  const title = `Buy ${category.name} Online – Best Price in Kerala & India`;
  const description = `Shop ${category.count}+ curated ${category.name} products online at Eacyclic (eacyclic.com). Cash on Delivery, free shipping & 7-day easy returns across Kerala and India.`;
  const canonical = `${SITE_URL}/category/${category.slug}`;
  const ogImage = category.image ? toAbsoluteUrl(category.image) : DEFAULT_IMAGE;

  return {
    title,
    description,
    keywords: [
      category.name,
      `buy ${category.name} online`,
      `${category.name} Kerala`,
      `${category.name} India`,
      `${category.name} price`,
      `${category.name} cash on delivery`,
      'Eacyclic',
      'eacyclic.com',
    ],
    alternates: {
      canonical,
      languages: {
        'en-IN': canonical,
        'x-default': canonical,
      },
    },
    openGraph: {
      title: `${title} | Eacyclic`,
      description,
      url: canonical,
      type: 'website',
      images: [{ url: ogImage, alt: `${category.name} at Eacyclic` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Eacyclic`,
      description,
      images: [ogImage],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const products = await getServerCatalog();
  const categories = getCategoriesFromProducts(products);
  const category = categories.find((c) => c.slug === decodeURIComponent(slug).toLowerCase());

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.categorySlug === category.slug);
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/product' },
    { name: category.name, path: `/category/${category.slug}` },
  ]);
  const itemListSchema = buildItemListJsonLd(`${category.name} at Eacyclic`, categoryProducts);

  return (
    <main>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={itemListSchema} />

      <section className="bg-[#fbf9f6] border-b border-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 text-center max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs text-gray-500 mb-3"
          >
            <Link href="/" className="hover:text-[#134e35]">Home</Link>
            <span>/</span>
            <Link href="/product" className="hover:text-[#134e35]">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{category.name}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#14261c] tracking-tight font-serif mb-3">
            {category.name}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
            Explore {category.count} thoughtfully selected <strong>{category.name}</strong> items at{' '}
            <strong>Eacyclic</strong> with Cash on Delivery, free doorstep shipping, and 7-day easy returns across Kerala &amp; India.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
        <Products initialCategory={category.name} />
      </Suspense>
    </main>
  );
}

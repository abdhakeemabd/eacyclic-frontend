import React from 'react';
import { notFound, redirect } from 'next/navigation';
import ProductDetails from '@/component/product-details';
import RelatedProduct from '@/component/related-product';
import JsonLd from '@/components/providers/JsonLd';
import { findProductByLegacyId, getLiveCatalog, getServerProductById } from '@/lib/catalog';
import {
  SITE_URL,
  toAbsoluteUrl,
  buildProductDescription,
  buildProductKeywords,
  buildProductJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const revalidate = 1800;
export const dynamicParams = true;

export async function generateStaticParams() {
  const products = await getLiveCatalog();
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getServerProductById(id);

  if (!product) {
    return {
      title: 'Product Not Found',
      description: 'This product could not be found on Eacyclic.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const price = Math.round(Number(product.offerPrice ?? product.price ?? 0));
  const title = product.name;
  const description = buildProductDescription(product);
  const keywords = buildProductKeywords(product);
  const canonical = `${SITE_URL}/product-view/${product.id}`;
  const ogImage = toAbsoluteUrl(product.image_url || product.image || product.gallery?.[0]);

  return {
    title,
    description,
    keywords,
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
      siteName: 'Eacyclic',
      locale: 'en_IN',
      images: [
        {
          url: ogImage,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Eacyclic`,
      description,
      images: [ogImage],
    },
    other: {
      'product:price:amount': price > 0 ? String(price) : '0',
      'product:price:currency': 'INR',
      'product:availability': product.stock > 0 ? 'in stock' : 'out of stock',
    },
  };
}

export default async function ProductViewPage({ params }) {
  const { id } = await params;
  const allProducts = await getLiveCatalog();
  const product = await getServerProductById(id, allProducts);

  if (!product) {
    const moved = findProductByLegacyId(id, allProducts);
    // Temporary on purpose: the database may assign this number to a new product later.
    if (moved) redirect(`/product-view/${moved.id}`);
    notFound();
  }
  const productSchema = buildProductJsonLd(product);
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/product' },
    ...(product.category
      ? [{ name: product.category, path: `/category/${product.categorySlug}` }]
      : []),
    { name: product.name, path: `/product-view/${product.id}` },
  ]);

  return (
    <main>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#fbf9f6] border-b border-gray-100 py-5 sm:py-6">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-7xl flex items-center justify-between gap-4">
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5c6e61] truncate">
            {product.category} • Eacyclic Marketplace
          </p>
          <span className="text-[11px] font-semibold text-[#134e35] whitespace-nowrap">
            Cash on Delivery Available
          </span>
        </div>
      </section>

      <ProductDetails initialProduct={product} />
      <RelatedProduct currentProductId={product.id} initialProducts={allProducts} />
    </main>
  );
}

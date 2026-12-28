import React from 'react';
import HomeBanner from '@/component/home-banner';
import HomeProduct from '@/component/home-product';
import JsonLd from '@/components/providers/JsonLd';
import { getServerCatalog } from '@/lib/catalog';
import { STORE_FAQS } from '@/data/faqs';
import {
  SITE_URL,
  DEFAULT_IMAGE,
  buildFaqJsonLd,
  buildItemListJsonLd,
} from '@/lib/seo';

export const revalidate = 1800;

export const metadata = {
  title: {
    absolute: 'Eacyclic – Official Online Shopping Store in Kerala & India',
  },
  description:
    'Eacyclic (eacyclic.com) is an online marketplace based in Malappuram, Kerala, connecting buyers with independent sellers across India for home decor, kitchen utilities, furniture, appliances, perfumes, jewellery, kids toys & everyday essentials with Cash on Delivery.',
  keywords: [
    'Eacyclic',
    'eacyclic.com',
    'Eacyclic online shopping',
    'Eacyclic store',
    'Eacyclic Kerala',
    'Eacyclic Malappuram',
    'home decor online Kerala',
    'home utilities India',
    'furniture online Kerala',
    'cash on delivery shopping India',
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      'en-IN': `${SITE_URL}/`,
      'x-default': `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: 'Eacyclic – Official Online Shopping Store in Kerala & India',
    description:
      'Shop home decor, kitchen utilities, furniture, appliances & everyday essentials on Eacyclic (eacyclic.com) with Cash on Delivery and free shipping across Kerala and India.',
    url: `${SITE_URL}/`,
    type: 'website',
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic Official Online Store' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eacyclic – Official Online Shopping Store in Kerala & India',
    description:
      'Shop home essentials, furniture, appliances & lifestyle picks on Eacyclic (eacyclic.com) with Cash on Delivery across Kerala and India.',
    images: [DEFAULT_IMAGE],
  },
};

export default async function HomePage() {
  const products = await getServerCatalog();
  const faqSchema = buildFaqJsonLd(STORE_FAQS);
  const itemListSchema = buildItemListJsonLd('Featured Products on Eacyclic', products.slice(0, 12));

  return (
    <main className="w-full bg-white">
      <JsonLd data={faqSchema} />
      <JsonLd data={itemListSchema} />
      <HomeBanner />
      <HomeProduct initialProducts={products} />
    </main>
  );
}

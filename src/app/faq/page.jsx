import React from 'react';
import Faq from '@/views/faq';
import JsonLd from '@/components/providers/JsonLd';
import { STORE_FAQS } from '@/data/faqs';
import {
  SITE_URL,
  DEFAULT_IMAGE,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';

export const metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description:
    'Answers about Cash on Delivery, free shipping across Kerala & India, order tracking, 1-click reorders, and 7-day returns at Eacyclic (eacyclic.com).',
  keywords: [
    'Eacyclic FAQ',
    'cash on delivery Kerala',
    'Eacyclic shipping time',
    'Eacyclic returns',
    'Eacyclic order tracking',
  ],
  alternates: {
    canonical: `${SITE_URL}/faq`,
    languages: {
      'en-IN': `${SITE_URL}/faq`,
      'x-default': `${SITE_URL}/faq`,
    },
  },
  openGraph: {
    title: 'Frequently Asked Questions (FAQ) | Eacyclic',
    description:
      'Find answers about placing Cash on Delivery orders, delivery times across Kerala & India, and our 7-day easy replacement guarantee at Eacyclic.',
    url: `${SITE_URL}/faq`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic FAQ' }],
  },
};

export default function FaqPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ]);
  const faqSchema = buildFaqJsonLd(STORE_FAQS);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <Faq />
    </>
  );
}

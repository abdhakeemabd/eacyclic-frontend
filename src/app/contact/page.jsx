import React from 'react';
import ContactBanner from '@/component/contact-banner';
import ContactForm from '@/component/contact-form';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'Contact Eacyclic – Customer Support & Order Help',
  description:
    'Get in touch with Eacyclic (eacyclic.com). Call +91 98460 07257 or email eacyclic@gmail.com for order tracking, Cash on Delivery, and product support across Kerala & India.',
  keywords: [
    'contact Eacyclic',
    'Eacyclic customer support',
    'Eacyclic phone number',
    'Eacyclic WhatsApp',
    'eacyclic.com contact',
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
    languages: {
      'en-IN': `${SITE_URL}/contact`,
      'x-default': `${SITE_URL}/contact`,
    },
  },
  openGraph: {
    title: 'Contact Eacyclic – Customer Support & Order Help',
    description:
      'Need help with an order on Eacyclic? Call +91 98460 07257 or email eacyclic@gmail.com for Cash on Delivery and shipping support.',
    url: `${SITE_URL}/contact`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Contact Eacyclic' }],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbSchema} />
      <ContactBanner />
      <ContactForm />
    </main>
  );
}

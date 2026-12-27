import React from 'react';
import AboutBanner from '@/component/about-banner';
import AboutUs from '@/component/about-us';
import HowWork from '@/component/how-work';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'About Eacyclic – Official Online Store in Kerala & India',
  description:
    'Learn about Eacyclic (eacyclic.com), based in Edavannappara, Malappuram, Kerala — making thoughtful home utilities, decor, furniture, and everyday products easy to buy across India.',
  keywords: [
    'about Eacyclic',
    'eacyclic.com',
    'Eacyclic Malappuram',
    'Eacyclic Edavannappara',
    'online shopping Kerala',
  ],
  alternates: {
    canonical: `${SITE_URL}/about`,
    languages: {
      'en-IN': `${SITE_URL}/about`,
      'x-default': `${SITE_URL}/about`,
    },
  },
  openGraph: {
    title: 'About Eacyclic – Official Online Store in Kerala & India',
    description:
      'Based in Edavannappara, Malappuram, Kerala, Eacyclic curates thoughtful home utilities, decor, and everyday products delivered across India.',
    url: `${SITE_URL}/about`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'About Eacyclic' }],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbSchema} />
      <AboutBanner />
      <AboutUs />
      <HowWork />
    </main>
  );
}

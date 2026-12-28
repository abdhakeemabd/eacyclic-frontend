import React from 'react';
import Link from 'next/link';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and conditions governing orders, pricing, Cash on Delivery, shipping, returns, and website use at Eacyclic (eacyclic.com) in Kerala & India.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: 'Terms & Conditions | Eacyclic',
    description:
      'Review the shopping, ordering, Cash on Delivery, and return terms for Eacyclic (eacyclic.com).',
    url: `${SITE_URL}/terms`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic Terms & Conditions' }],
  },
};

export default function TermsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms' },
  ]);

  return (
    <main className="bg-[#fbf9f6] min-h-screen">
      <JsonLd data={breadcrumb} />

      <section className="border-b border-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-4xl text-center">
          <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#134e35] mb-2">
            LEGAL &amp; TRUST
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#14261c] tracking-tight font-serif mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-[#5c6e61]">
            Effective Date: December 28, 2026 • Eacyclic (eacyclic.com)
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <article className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-3xl space-y-8 text-sm text-[#3d4d44] leading-relaxed">
          <p>
            By accessing or placing an order on <strong>Eacyclic</strong> (eacyclic.com), you agree
            to the terms below. Please read them carefully before completing a purchase.
          </p>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">1. Products &amp; Pricing</h2>
            <p>
              All prices listed on Eacyclic are in Indian Rupees (INR). We make every effort to keep
              product descriptions, images, variant options, and pricing accurate. Slight variations
              in color may occur due to lighting or screen settings.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">2. Orders &amp; Cash on Delivery</h2>
            <p>
              Orders placed on Eacyclic are eligible for Cash on Delivery (pay with cash or UPI at
              your doorstep when your parcel arrives). Please provide an accurate phone number and
              complete address so our courier can reach you without delays.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">3. Order Cancellations</h2>
            <p>
              You may cancel an order before it is dispatched from your Orders page or by contacting
              our support team. Once dispatched, please refer to our{' '}
              <Link href="/return-policy" className="text-[#134e35] font-semibold hover:underline">
                Return &amp; Refund Policy
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">4. Shipping &amp; Returns</h2>
            <p>
              Delivery timelines, free shipping coverage, and replacement rules are detailed in our{' '}
              <Link href="/shipping-policy" className="text-[#134e35] font-semibold hover:underline">
                Shipping Policy
              </Link>{' '}
              and{' '}
              <Link href="/return-policy" className="text-[#134e35] font-semibold hover:underline">
                Return &amp; Refund Policy
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">5. Marketplace Role &amp; Legal Disclosure</h2>
            <p>
              Eacyclic operates as an online marketplace connecting buyers with independent
              sellers who list and ship products directly to customers. In accordance with India&apos;s
              Consumer Protection (E-Commerce) Rules, 2020:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Legal Entity Name:</strong> [To be updated]</li>
              <li><strong>Registered Office Address:</strong> Edavannappara, Malappuram, Kerala, India [Add full street address &amp; pincode]</li>
              <li><strong>GSTIN:</strong> [To be updated]</li>
              <li><strong>Grievance Officer:</strong> [To be updated — full name &amp; designation]</li>
              <li>
                <strong>Customer Care / Grievance Contact:</strong>{' '}
                <a href="mailto:eacyclic@gmail.com" className="text-[#134e35] font-semibold hover:underline">
                  eacyclic@gmail.com
                </a>{' '}
                |{' '}
                <a href="tel:+919846007257" className="text-[#134e35] font-semibold hover:underline">
                  +91 98460 07257
                </a>
              </li>
            </ul>
            <p>
              These terms are governed by the laws of India.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

import React from 'react';
import Link from 'next/link';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'Privacy Policy',
  description:
    'Read how Eacyclic (eacyclic.com) collects, uses, and protects your name, phone number, email, and delivery address when you shop online across Kerala & India.',
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: 'Privacy Policy | Eacyclic',
    description:
      'How Eacyclic (eacyclic.com) handles customer contact details, delivery addresses, cookies, and order security.',
    url: `${SITE_URL}/privacy-policy`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic Privacy Policy' }],
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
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
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#5c6e61]">
            Effective Date: December 28, 2026 • Eacyclic (eacyclic.com)
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <article className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-3xl space-y-8 text-sm text-[#3d4d44] leading-relaxed">
          <p>
            At <strong>Eacyclic</strong> (eacyclic.com), based in Edavannappara, Malappuram, Kerala,
            India, we respect your privacy and handle your personal information responsibly. This
            policy explains what data we collect when you browse our website or place an order, and
            how we keep it safe.
          </p>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">1. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Order &amp; Delivery Details:</strong> your full name, phone number, email
                address, and shipping address (house name, area, city, district, state, and pincode).
              </li>
              <li>
                <strong>Account Sign-In:</strong> your email address used for one-time password (OTP)
                verification so you can view order history and saved addresses.
              </li>
              <li>
                <strong>Support Inquiries:</strong> messages, phone numbers, and emails you submit
                through our Contact form or WhatsApp.
              </li>
              <li>
                <strong>Basic Analytics &amp; Local Storage:</strong> anonymous site usage metrics
                via Google Analytics (GA4) and browser storage for your shopping bag and wishlist.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">2. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Confirming, packing, shipping, and delivering your Cash on Delivery orders.</li>
              <li>Sending order confirmations, OTP sign-in codes, and live delivery status updates.</li>
              <li>Responding to customer support requests, replacements, and return inquiries.</li>
              <li>Improving product selection, website speed, and shopping experience.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">3. Sharing &amp; Protection</h2>
            <p>
              We do <strong>not</strong> sell or rent your personal information. We share only the
              minimum delivery details (name, phone number, and shipping address) required with our
              trusted courier and logistics partners so your parcel reaches your doorstep safely.
              Our website uses HTTPS encryption to protect data in transit.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#14261c] font-serif">4. Your Rights &amp; Data Requests</h2>
            <p>
              You may request access to, correction of, or deletion of your account and personal
              details at any time by emailing{' '}
              <a href="mailto:eacyclic@gmail.com" className="text-[#134e35] font-semibold hover:underline">
                eacyclic@gmail.com
              </a>{' '}
              or calling{' '}
              <a href="tel:+919846007257" className="text-[#134e35] font-semibold hover:underline">
                +91 98460 07257
              </a>
              .
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#eaf4ee] border border-[#d6eadf] text-xs text-[#14261c] flex flex-wrap items-center justify-between gap-3">
            <span>Have a privacy question? We respond within 24 business hours.</span>
            <Link href="/contact" className="font-bold text-[#134e35] hover:underline">
              Contact Eacyclic →
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}

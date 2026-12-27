import React from 'react';
import Link from 'next/link';
import { RotateCcw, ShieldCheck, Mail, PhoneCall } from 'lucide-react';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'Return & Refund Policy',
  description:
    'Easy 7-day replacement and return policy at Eacyclic (eacyclic.com). Learn how to report damaged, defective, or wrong items and receive a quick replacement or refund.',
  alternates: {
    canonical: `${SITE_URL}/return-policy`,
  },
  openGraph: {
    title: 'Return & Refund Policy | Eacyclic',
    description:
      '7-day easy replacement or return guarantee on eligible orders at Eacyclic (eacyclic.com).',
    url: `${SITE_URL}/return-policy`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic Return & Refund Policy' }],
  },
};

export default function ReturnPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Return & Refund Policy', path: '/return-policy' },
  ]);

  return (
    <main className="bg-[#fbf9f6] min-h-screen">
      <JsonLd data={breadcrumb} />

      <section className="border-b border-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-4xl text-center">
          <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#134e35] mb-2">
            7-DAY GUARANTEE
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#14261c] tracking-tight font-serif mb-3">
            Return &amp; Refund Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#5c6e61]">
            Hassle-free 7-day replacement or return on damaged, defective, or wrong items.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-3xl space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6] flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-[#134e35] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#14261c]">7-Day Return Window</p>
                <p className="text-xs text-[#5c6e61] mt-1">
                  Request a replacement or return within 7 days of delivery.
                </p>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#134e35] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#14261c]">Damaged or Wrong Item</p>
                <p className="text-xs text-[#5c6e61] mt-1">
                  Full replacement or refund if an item arrives damaged, defective, or incorrect.
                </p>
              </div>
            </div>
          </div>

          <article className="space-y-6 text-sm text-[#3d4d44] leading-relaxed">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">1. Eligibility for Returns</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Report the issue within <strong>7 calendar days</strong> of receiving the parcel.</li>
                <li>Keep the product unused in its original packaging with all accessories/tags.</li>
                <li>
                  A quick photo or short unboxing video helps us process damaged or missing-item
                  claims faster.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">2. Non-Returnable Items</h2>
              <p>
                For hygiene and safety reasons, opened personal-care items, soaps, perfumes, and
                consumable grocery/food items cannot be returned unless they arrived damaged or
                expired.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">3. Refunds &amp; Replacements</h2>
              <p>
                Once your return request is verified, we dispatch a free replacement or issue your
                refund to your preferred UPI/bank account within <strong>3–5 business days</strong>{' '}
                after pickup or verification.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">4. How to Request a Return</h2>
              <p>Contact us with your Order ID and issue details via:</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="mailto:eacyclic@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#eaf4ee] text-[#134e35] text-xs font-bold hover:bg-[#dceee4] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  eacyclic@gmail.com
                </a>
                <a
                  href="tel:+919846007257"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#eaf4ee] text-[#134e35] text-xs font-bold hover:bg-[#dceee4] transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  +91 98460 07257
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#134e35] text-white text-xs font-bold hover:bg-[#0e3a27] transition-colors"
                >
                  Open Contact Form →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

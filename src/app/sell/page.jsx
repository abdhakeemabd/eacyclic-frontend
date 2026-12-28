import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Sell on Eacyclic',
  robots: { index: false, follow: false },
};

export default function SellPage() {
  redirect('/contact');
}

/* Temporarily hidden — uncomment to restore the /sell page
import React from 'react';
import Link from 'next/link';
import { Store, Truck, FileCheck2, ShieldCheck } from 'lucide-react';
import SellForm from '@/component/SellForm';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'Sell on Eacyclic – Seller Onboarding & Marketplace Signup',
  description:
    'Join Eacyclic, an online marketplace based in Malappuram, Kerala connecting buyers with independent sellers across India. Apply to list and ship your products directly to customers.',
  keywords: [
    'sell on Eacyclic',
    'Eacyclic seller registration',
    'online marketplace Kerala',
    'seller onboarding India',
    'eacyclic.com seller',
  ],
  alternates: {
    canonical: `${SITE_URL}/sell`,
  },
  openGraph: {
    title: 'Sell on Eacyclic – Online Marketplace Seller Signup',
    description:
      'Apply to list your products on Eacyclic and ship directly to customers across Kerala and India.',
    url: `${SITE_URL}/sell`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Sell on Eacyclic Marketplace' }],
  },
};

export default function SellPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Sell on Eacyclic', path: '/sell' },
  ]);

  return (
    <main className="bg-[#fbf9f6] min-h-screen">
      <JsonLd data={breadcrumb} />

      <section className="border-b border-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-4xl text-center">
          <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#134e35] mb-2">
            MARKETPLACE PARTNER PROGRAM
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#14261c] tracking-tight font-serif mb-3">
            Sell on Eacyclic.
          </h1>
          <p className="text-xs sm:text-sm text-[#5c6e61] max-w-2xl mx-auto leading-relaxed">
            Eacyclic is an online marketplace based in Malappuram, Kerala, connecting buyers with
            independent sellers across India. Submit your application below to start onboarding.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl font-bold text-[#14261c] font-serif">How it works</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6]">
                <Store className="w-5 h-5 text-[#134e35] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#14261c]">1. Apply &amp; Verify</h3>
                  <p className="text-xs text-[#5c6e61] mt-1 leading-relaxed">
                    Submit your business details, GSTIN (as applicable), PAN, and product category
                    for seller verification.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6]">
                <FileCheck2 className="w-5 h-5 text-[#134e35] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#14261c]">2. Seller Agreement &amp; Undertaking</h3>
                  <p className="text-xs text-[#5c6e61] mt-1 leading-relaxed">
                    Complete the written seller undertaking confirming accurate product details,
                    along with payout bank account verification.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6]">
                <Truck className="w-5 h-5 text-[#134e35] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#14261c]">3. List &amp; Ship Directly</h3>
                  <p className="text-xs text-[#5c6e61] mt-1 leading-relaxed">
                    Once approved, list your products on Eacyclic and ship orders directly to
                    customers across Kerala and India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#eaf4ee] border border-[#cde3d6]">
                <ShieldCheck className="w-5 h-5 text-[#134e35] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#14261c]">Commission &amp; Payout Terms</h3>
                  <p className="text-xs text-[#4e5b52] mt-1 leading-relaxed">
                    [To be updated: insert confirmed marketplace commission %, settlement/payout
                    cycle, and applicable GST/TCS rules confirmed with your Chartered Accountant.]
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#5c6e61]">
              Questions before applying? Reach us via{' '}
              <Link href="/contact" className="text-[#134e35] font-semibold hover:underline">
                Contact Support
              </Link>{' '}
              or email{' '}
              <a href="mailto:eacyclic@gmail.com" className="text-[#134e35] font-semibold hover:underline">
                eacyclic@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#e3ebe6] shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14261c] font-serif mb-1">
              Seller Application Form
            </h2>
            <p className="text-xs text-[#5c6e61] mb-6">
              Fields marked * are required. Do not enter passwords or bank PINs here.
            </p>
            <SellForm />
          </div>
        </div>
      </section>
    </main>
  );
}
*/

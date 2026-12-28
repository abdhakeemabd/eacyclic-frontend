import React from 'react';
import Link from 'next/link';
import { Truck, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import JsonLd from '@/components/providers/JsonLd';
import { SITE_URL, DEFAULT_IMAGE, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = {
  title: 'Shipping & Delivery Policy',
  description:
    'Learn about free doorstep shipping, Cash on Delivery availability, dispatch speed, and delivery timelines across Kerala (2–4 days) and India (3–5 days) at Eacyclic.',
  alternates: {
    canonical: `${SITE_URL}/shipping-policy`,
  },
  openGraph: {
    title: 'Shipping & Delivery Policy | Eacyclic',
    description:
      'Fast dispatch, free doorstep delivery, Cash on Delivery & live order tracking across Kerala and India at Eacyclic.',
    url: `${SITE_URL}/shipping-policy`,
    images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: 'Eacyclic Shipping Policy' }],
  },
};

export default function ShippingPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Shipping Policy', path: '/shipping-policy' },
  ]);

  return (
    <main className="bg-[#fbf9f6] min-h-screen">
      <JsonLd data={breadcrumb} />

      <section className="border-b border-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-4xl text-center">
          <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#134e35] mb-2">
            DELIVERY INFO
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#14261c] tracking-tight font-serif mb-3">
            Shipping &amp; Delivery Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#5c6e61]">
            Free doorstep shipping &amp; Cash on Delivery across Kerala and India.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-3xl space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6] text-center">
              <Clock className="w-6 h-6 text-[#134e35] mx-auto mb-2" />
              <p className="text-xs font-bold text-[#14261c]">Dispatch Time</p>
              <p className="text-xs text-[#5c6e61] mt-1">Within 24 business hours</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6] text-center">
              <MapPin className="w-6 h-6 text-[#134e35] mx-auto mb-2" />
              <p className="text-xs font-bold text-[#14261c]">Kerala Delivery</p>
              <p className="text-xs text-[#5c6e61] mt-1">2–4 business days</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#fbf9f6] border border-[#e3ebe6] text-center">
              <Truck className="w-6 h-6 text-[#134e35] mx-auto mb-2" />
              <p className="text-xs font-bold text-[#14261c]">Pan-India Delivery</p>
              <p className="text-xs text-[#5c6e61] mt-1">3–5 business days</p>
            </div>
          </div>

          <article className="space-y-6 text-sm text-[#3d4d44] leading-relaxed">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">Shipping Charges</h2>
              <p>
                Most items on <strong>Eacyclic</strong> include <strong>free doorstep shipping</strong>{' '}
                across Kerala and India. Any applicable shipping fee for oversized items is clearly
                displayed on the product and checkout page before you confirm your order.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">Cash on Delivery (COD)</h2>
              <p>
                No advance payment is required. Pay safely with cash or UPI scan right at your
                doorstep when your parcel arrives.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">Order Tracking</h2>
              <p>
                As soon as your order is confirmed, you receive an Order ID and tracking number via
                email and on your{' '}
                <Link href="/profile?tab=orders" className="text-[#134e35] font-semibold hover:underline">
                  Your Orders
                </Link>{' '}
                page.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#14261c] font-serif">Address &amp; Delivery Delays</h2>
              <p>
                Please ensure your mobile number and complete delivery address (including pincode)
                are accurate. Remote areas, weather conditions, or public holidays may occasionally
                add 1–2 extra days.
              </p>
            </div>
          </article>

          <div className="p-5 rounded-2xl bg-[#eaf4ee] border border-[#d6eadf] text-xs text-[#14261c] flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#134e35]" />
              Orders are shipped directly by independent sellers with live tracking.
            </span>
            <Link href="/return-policy" className="font-bold text-[#134e35] hover:underline">
              View Return Policy →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

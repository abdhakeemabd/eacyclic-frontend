import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';
import heroLivingImg from '../assets/images/img/2.webp';
import heroDecorImg from '../assets/images/img/4.webp';
import { resolveImgSrc } from '@/lib/seo';

export default function HomeBanner() {
  const trustFeatures = [
    {
      id: 1,
      icon: Truck,
      title: 'Cash on Delivery',
      desc: 'Pay at your doorstep with free shipping across India.'
    },
    {
      id: 2,
      icon: ShieldCheck,
      title: 'Direct from Sellers',
      desc: 'Independent sellers ship directly to your doorstep across India.'
    },
    {
      id: 3,
      icon: CheckCircle2,
      title: 'Thoughtfully Picked',
      desc: 'Practical designs built for everyday living.'
    },
    {
      id: 4,
      icon: RotateCcw,
      title: '7-Day Easy Returns',
      desc: 'Quick replacement if anything arrives damaged.'
    }
  ];

  return (
    <div className="w-full bg-[#fbf9f6] font-['Poppins',sans-serif]">
      {/* Editorial Split Hero Section */}
      <section className="relative overflow-hidden border-b border-[#ece7df]">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-6 max-w-xl">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#134e35] mb-4">
                Eacyclic Marketplace • Kerala &amp; India
              </p>

              <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-semibold tracking-[-0.025em] text-[#14261c] leading-[1.12] mb-4">
                Eacyclic — thoughtful finds for your home.
              </h1>

              <p className="text-[#4e5b52] text-sm sm:text-base leading-relaxed mb-7 max-w-md font-normal">
                Home utilities, decor, and daily essentials — delivered to your door with Cash on Delivery.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/product"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#134e35] hover:bg-[#0e3a27] text-white text-sm font-medium px-7 py-3.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 group"
                >
                  <span>Explore products</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/category/home-decor"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#134e35] hover:text-[#0b2b1d] px-3 py-3 transition-colors group"
                >
                  <span>Discover home</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>

              {/* Clean Typographic Highlights */}
              <div className="mt-9 pt-6 border-t border-[#e8e3da] grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <div className="text-sm sm:text-base font-semibold text-[#14261c]">COD</div>
                  <div className="text-[11px] sm:text-xs text-[#5c6e61] mt-0.5">Pay at doorstep</div>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-semibold text-[#14261c]">Free</div>
                  <div className="text-[11px] sm:text-xs text-[#5c6e61] mt-0.5">Delivery across India</div>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-semibold text-[#14261c]">7 Days</div>
                  <div className="text-[11px] sm:text-xs text-[#5c6e61] mt-0.5">Easy returns</div>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Editorial Photo Mosaic */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
                {/* Main Tall Living Room Image */}
                <Link
                  href="/product"
                  className="col-span-7 relative group rounded-3xl overflow-hidden bg-[#efeae1] aspect-[4/5] shadow-sm"
                >
                  <img
                    src={resolveImgSrc(heroLivingImg)}
                    alt="Warm living room furniture and decor from Eacyclic"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/55 via-black/15 to-transparent">
                    <span className="inline-block text-[11px] font-medium tracking-wide text-white/95 bg-black/30 backdrop-blur-xs px-3 py-1 rounded-full">
                      Home &amp; Living
                    </span>
                  </div>
                </Link>

                {/* Right Stacked Column */}
                <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                  <Link
                    href="/category/home-decor"
                    className="relative group rounded-3xl overflow-hidden bg-[#efeae1] aspect-[4/3.6] shadow-sm"
                  >
                    <img
                      src={resolveImgSrc(heroDecorImg)}
                      alt="Minimalist home decor and indoor plant essentials from Eacyclic"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/50 via-black/10 to-transparent">
                      <span className="inline-block text-[11px] font-medium tracking-wide text-white/95 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-full">
                        Decor &amp; Plants
                      </span>
                    </div>
                  </Link>

                  <Link
                    href="/product"
                    className="flex-1 rounded-3xl bg-[#134e35] hover:bg-[#0f3f2b] text-white p-5 sm:p-6 flex flex-col justify-between transition-colors shadow-sm group"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b9dec9]">
                        Everyday Store
                      </span>
                      <p className="text-base sm:text-lg font-semibold leading-snug mt-1.5">
                        Utilities &amp; home picks built to last.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 mt-4">
                      <span>Browse collection</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4-Item Trust & Promise Strip */}
      <section className="bg-white border-b border-[#ece7df] py-7 sm:py-9">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {trustFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.id}
                  className="group rounded-2xl bg-[#fbf9f6] hover:bg-white border border-[#ebe6dd] hover:border-[#134e35]/25 p-5 transition-all duration-300 hover:shadow-[0_12px_28px_-12px_rgba(19,78,53,0.14)] flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#eaf4ee] group-hover:bg-[#134e35] text-[#134e35] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#14261c] leading-snug">
                      {feat.title}
                    </h2>
                    <p className="text-xs text-[#5c6e61] mt-1 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

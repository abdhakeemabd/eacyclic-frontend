import React from 'react';
import Link from 'next/link';
import { FaInstagram } from 'react-icons/fa';
import Logo from '../assets/images/logo/logo.png';
import { resolveImgSrc } from '@/lib/seo';

export default function Footer() {
  return (
    <footer className="w-full print:hidden">
      {/* 1. "Closer to You" Banner (Screenshot 3) */}
      <section className="bg-[#eaf4ee] py-14 sm:py-20 border-t border-b border-[#dde9e2]">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-4xl text-left sm:text-left">
          <div className="text-[11px] font-bold text-[#3d5a49] tracking-[0.2em] uppercase mb-2">
            CLOSER TO YOU
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#14261c] tracking-tight mb-3">
            Local roots. Endless possibilities.
          </h2>
          <p className="text-xs sm:text-sm text-[#486354] leading-relaxed max-w-xl">
            Discover the best of local and national products, delivered wherever you call home.
          </p>
        </div>
      </section>

      {/* 2. Main Footer Body (Screenshot 3) */}
      <section className="bg-white py-12 pb-28 md:py-16 md:pb-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            
            {/* Left Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <Link href="/" className="inline-block" aria-label="Eacyclic">
                <img src={resolveImgSrc(Logo)} alt="Eacyclic" className="h-7 sm:h-9 object-contain max-w-[140px]" />
              </Link>
              <div className="text-xs sm:text-sm text-gray-500 max-w-sm leading-relaxed">
                <p className="font-medium text-gray-700">Eacyclic — Online Marketplace.</p>
                <p className="mt-1">An online marketplace based in Malappuram, Kerala, connecting buyers with independent sellers across India. Cash on Delivery &amp; 7-day return support.</p>
                <p className="mt-1.5 text-[11px] text-gray-400">Edavannappara, Malappuram, Kerala, India • eacyclic.com</p>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://www.instagram.com/eacyclic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white text-xs font-bold shadow-xs hover:opacity-90 transition-opacity"
                >
                  <FaInstagram className="w-4 h-4" />
                  <span>@eacyclic</span>
                </a>
              </div>
            </div>

            {/* Explore Column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold text-gray-900 tracking-wider uppercase">
                Explore
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                <li>
                  <Link href="/product" className="hover:text-[#134e35] transition-colors">
                    All products
                  </Link>
                </li>
                <li>
                  <Link href="/category/home-decor" className="hover:text-[#134e35] transition-colors">
                    Home decor
                  </Link>
                </li>
                <li>
                  <Link href="/category/home-utilities" className="hover:text-[#134e35] transition-colors">
                    Home utilities
                  </Link>
                </li>
                <li>
                  <Link href="/category/home-appliances" className="hover:text-[#134e35] transition-colors">
                    Home appliances
                  </Link>
                </li>
                <li>
                  <Link href="/category/furniture" className="hover:text-[#134e35] transition-colors">
                    Furniture
                  </Link>
                </li>
                <li>
                  <Link href="/category/kids-and-toys" className="hover:text-[#134e35] transition-colors">
                    Kids &amp; Toys
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#134e35] transition-colors">
                    About Eacyclic
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#134e35] transition-colors">
                    Help &amp; FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/profile?tab=orders" className="hover:text-[#134e35] transition-colors">
                    Your orders
                  </Link>
                </li>
              </ul>
            </div>

            {/* Policies Column */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold text-gray-900 tracking-wider uppercase">
                Policies
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                {/* Temporarily hidden
                <li>
                  <Link href="/sell" className="hover:text-[#134e35] transition-colors font-semibold text-[#134e35]">
                    Sell on Eacyclic
                  </Link>
                </li>
                */}
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#134e35] transition-colors">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#134e35] transition-colors">
                    Terms &amp; conditions
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-policy" className="hover:text-[#134e35] transition-colors">
                    Shipping policy
                  </Link>
                </li>
                <li>
                  <Link href="/return-policy" className="hover:text-[#134e35] transition-colors">
                    Return &amp; refund
                  </Link>
                </li>
              </ul>
            </div>

            {/* Let's talk Column */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold text-gray-900 tracking-wider uppercase">
                Let's talk
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                <li>
                  <Link href="/contact" className="hover:text-[#134e35] transition-colors">
                    Contact us
                  </Link>
                </li>
                <li>
                  <a href="tel:+919846007257" className="hover:text-[#134e35] transition-colors">
                    +91 98460 07257
                  </a>
                </li>
                <li>
                  <a href="mailto:eacyclic@gmail.com" className="hover:text-[#134e35] transition-colors">
                    eacyclic@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Consumer Protection (E-Commerce) Rules, 2020 Disclosure Placeholder */}
          <div className="mt-10 pt-5 border-t border-gray-100 text-[11px] text-gray-500 leading-relaxed space-y-1">
            <p>
              <strong className="text-gray-700">Marketplace Entity Disclosure:</strong>{' '}
              Legal Name: <em>[To be updated]</em> • Registered Office: Edavannappara, Malappuram, Kerala, India <em>[Add full street address &amp; pincode]</em> • GSTIN: <em>[To be updated]</em>
            </p>
            <p>
              <strong className="text-gray-700">Grievance Officer:</strong>{' '}
              Name: <em>[To be updated]</em> • Email: <a href="mailto:eacyclic@gmail.com" className="text-[#134e35] hover:underline">eacyclic@gmail.com</a> • Phone: <a href="tel:+919846007257" className="text-[#134e35] hover:underline">+91 98460 07257</a>
            </p>
          </div>

          {/* Copyright Line */}
          <div className="mt-5 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
            <p>© 2026 Eacyclic (eacyclic.com). All rights reserved.</p>
            <p>Online Marketplace • Cash on Delivery Across India</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
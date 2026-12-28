import React from 'react';
import Link from 'next/link';
import {
  Home,
  ShoppingBag,
  HelpCircle,
  Search,
  ArrowRight,
  Lamp,
  UtensilsCrossed,
  Zap,
  Armchair,
  Puzzle,
  LayoutGrid,
  Truck,
  RotateCcw,
  PhoneCall,
} from 'lucide-react';
import { getServerCatalog } from '@/lib/catalog';
import { resolveImgSrc } from '@/lib/seo';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found on Eacyclic.',
  robots: {
    index: false,
    follow: false,
  },
};

const QUICK_CATEGORIES = [
  { name: 'Home Decor', href: '/category/home-decor', icon: Lamp, desc: 'Plants & accents' },
  { name: 'Home Utilities', href: '/category/home-utilities', icon: UtensilsCrossed, desc: 'Organizers & kitchen' },
  { name: 'Home Appliances', href: '/category/home-appliances', icon: Zap, desc: 'Everyday helpers' },
  { name: 'Furniture', href: '/category/furniture', icon: Armchair, desc: 'Beds, chairs & tables' },
  { name: 'Kids & Toys', href: '/category/kids-and-toys', icon: Puzzle, desc: 'Playful essentials' },
  { name: 'All Products', href: '/product', icon: LayoutGrid, desc: 'Browse full store' },
];

export default async function NotFound() {
  let featuredProducts = [];
  try {
    const catalog = await getServerCatalog();
    featuredProducts = Array.isArray(catalog) ? catalog.slice(0, 4) : [];
  } catch {
    featuredProducts = [];
  }

  return (
    <main className="relative overflow-hidden bg-[#fbf9f6] text-[#14261c]">
      {/* Subtle botanical ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#dff0e6]/70 blur-3xl" />
        <div className="absolute top-32 -right-28 h-96 w-96 rounded-full bg-[#f2e8d8]/65 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-[#eaf4ee]/70 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(#134e35 0.65px, transparent 0.65px)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse 65% 55% at 50% 25%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 25%, black, transparent 75%)',
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto max-w-4xl px-6 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16 text-center">
        {/* Status pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#134e35]/15 bg-white/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#134e35] shadow-xs backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c98a2e]" />
          <span>Error 404 • Page Not Found</span>
        </div>

        {/* Sculptural 404 display numeral with minimal botanical-bag center mark */}
        <div
          aria-hidden="true"
          className="mt-7 mb-5 flex items-center justify-center gap-3 sm:gap-5 select-none"
        >
          <span className="font-serif text-[5.5rem] sm:text-[8.5rem] font-semibold leading-none tracking-tight text-[#134e35]">
            4
          </span>

          <div className="relative flex h-24 w-24 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-[#134e35]/20 bg-white shadow-[0_12px_40px_-14px_rgba(19,78,53,0.28)]">
            <div className="absolute inset-2 rounded-full border border-dashed border-[#134e35]/20" />
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="h-11 w-11 sm:h-14 sm:w-14 text-[#134e35]"
            >
              <path
                d="M19 26h26l-2.4 24a3 3 0 0 1-3 2.7H24.4a3 3 0 0 1-3-2.7L19 26Z"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
                fill="#eaf4ee"
              />
              <path
                d="M25 26v-4a7 7 0 0 1 14 0v4"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M32 33c3.5 0 6 2.5 6 6-3.5 0-6-2.5-6-6Z"
                fill="#134e35"
              />
              <path
                d="M32 43c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z"
                fill="#c98a2e"
              />
              <path
                d="M32 45v-8"
                stroke="#134e35"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span className="font-serif text-[5.5rem] sm:text-[8.5rem] font-semibold leading-none tracking-tight text-[#134e35]">
            4
          </span>
        </div>

        {/* Heading & copy */}
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#14261c] leading-[1.12]">
          This page stepped out for a moment.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#526358] leading-relaxed">
          The link you followed may have moved, expired, or been mistyped. Search our store below or jump right into one of our popular categories.
        </p>

        {/* Search bar (works cleanly with static /product?search= route) */}
        <form
          action="/product"
          method="GET"
          role="search"
          className="mx-auto mt-8 flex max-w-lg items-center gap-2 rounded-full border border-[#134e35]/15 bg-white p-1.5 pl-4 shadow-[0_10px_30px_-12px_rgba(20,38,28,0.16)] focus-within:border-[#134e35]/50 focus-within:ring-4 focus-within:ring-[#134e35]/10 transition-all"
        >
          <Search className="h-4 w-4 shrink-0 text-[#5c6e61]" />
          <input
            type="search"
            name="search"
            aria-label="Search products on Eacyclic"
            placeholder="Search for cereal dispenser, chairs, perfumes..."
            className="w-full min-w-0 bg-transparent py-2 text-sm text-[#14261c] placeholder:text-[#7c8c81] outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#134e35] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3a27] cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Primary CTA buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#134e35] px-6 py-3 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0e3a27] hover:-translate-y-0.5"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/product"
            className="inline-flex items-center gap-2 rounded-full border border-[#134e35]/20 bg-[#eaf4ee] px-6 py-3 text-xs font-semibold text-[#134e35] transition-all hover:bg-[#dceddf] hover:-translate-y-0.5"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Browse All Products</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#14261c]/12 bg-white px-6 py-3 text-xs font-semibold text-[#324238] transition-all hover:border-[#134e35]/30 hover:text-[#134e35] hover:-translate-y-0.5"
          >
            <HelpCircle className="h-4 w-4" />
            <span>Contact Support</span>
          </Link>
        </div>
      </section>

      {/* Quick Categories Grid */}
      <section className="relative z-10 container mx-auto max-w-6xl px-6 pb-12 sm:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#134e35]">
              Explore Instead
            </p>
            <h2 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#14261c]">
              Popular departments
            </h2>
          </div>
          <Link
            href="/product"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#134e35] hover:underline"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
          {QUICK_CATEGORIES.map(({ name, href, icon: Icon, desc }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border border-[#e3ebe6] bg-white/95 p-4 transition-all hover:-translate-y-1 hover:border-[#134e35]/35 hover:shadow-[0_12px_28px_-16px_rgba(19,78,53,0.3)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4ee] text-[#134e35] transition-colors group-hover:bg-[#134e35] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-semibold text-[#14261c] group-hover:text-[#134e35] transition-colors">
                    {name}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9aa89f] transition-all group-hover:translate-x-0.5 group-hover:text-[#134e35]" />
                </div>
                <p className="mt-0.5 text-[11px] text-[#66786c]">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured / Latest Products */}
      {featuredProducts.length > 0 && (
        <section className="relative z-10 border-t border-[#e5ede8] bg-white py-12 sm:py-14">
          <div className="container mx-auto max-w-6xl px-6 sm:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#134e35]">
                  Back on Track
                </p>
                <h2 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#14261c]">
                  Fresh finds from Eacyclic
                </h2>
              </div>
              <Link
                href="/product"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#134e35] hover:underline"
              >
                <span>Shop all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 sm:gap-5">
              {featuredProducts.map((product) => {
                const img = resolveImgSrc(product.image_url || product.image || product.gallery?.[0]);
                const price = Math.round(Number(product.offerPrice ?? product.price ?? 0));
                const oldPrice = Math.round(Number(product.oldPrice ?? product.old_price ?? 0));
                const hasDiscount = oldPrice > price && price > 0;
                const pct = hasDiscount ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

                return (
                  <Link
                    key={product.id}
                    href={`/product-view/${product.id}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6ece8] bg-[#fbf9f6]/60 transition-all hover:-translate-y-1 hover:border-[#134e35]/30 hover:bg-white hover:shadow-[0_14px_30px_-16px_rgba(20,38,28,0.22)]"
                  >
                    <div className="relative aspect-square w-full overflow-hidden bg-[#f2f5f3]">
                      {img ? (
                        <img
                          src={img}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#9aa89f]">
                          <ShoppingBag className="h-8 w-8" />
                        </div>
                      )}
                      {pct > 0 && (
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-[#134e35] px-2.5 py-0.5 text-[10px] font-bold text-white">
                          {pct}% OFF
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#5c6e61]">
                        {product.category}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-xs sm:text-sm font-semibold text-[#14261c] group-hover:text-[#134e35] transition-colors">
                        {product.name}
                      </h3>
                      <div className="mt-auto flex items-baseline gap-2 pt-2.5">
                        {price > 0 && (
                          <span className="text-sm sm:text-base font-bold text-[#14261c]">
                            ₹{price.toLocaleString('en-IN')}
                          </span>
                        )}
                        {hasDiscount && (
                          <span className="text-[11px] text-[#849288] line-through">
                            ₹{oldPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Trust Strip */}
      <section className="relative z-10 border-t border-[#e5ede8] bg-[#f4f8f5] py-5">
        <div className="container mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 text-xs text-[#3d5245]">
          <div className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4 text-[#134e35]" />
            <span>Cash on Delivery across India</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <RotateCcw className="h-4 w-4 text-[#134e35]" />
            <span>7-day easy returns</span>
          </div>
          <a
            href="tel:+919846007257"
            className="inline-flex items-center gap-2 font-semibold text-[#134e35] hover:underline"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Need help? +91 98460 07257</span>
          </a>
        </div>
      </section>
    </main>
  );
}

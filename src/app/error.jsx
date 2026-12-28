'use client';

import Link from 'next/link';

export default function Error({ retry }) {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-[#fbf9f6]">
      <h1 className="text-2xl sm:text-3xl font-bold text-[#14261c] font-serif">
        This page is taking longer than usual
      </h1>
      <p className="mt-3 text-sm text-gray-600 max-w-md">
        We couldn&apos;t load it just now. Please try again in a few seconds.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="px-6 py-3 rounded-full bg-[#134e35] hover:bg-[#0e3a27] text-white text-sm font-semibold cursor-pointer"
        >
          Try again
        </button>
        <Link
          href="/product"
          className="px-6 py-3 rounded-full border border-gray-300 text-gray-800 text-sm font-semibold"
        >
          All products
        </Link>
      </div>
    </main>
  );
}

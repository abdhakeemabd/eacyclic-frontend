'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      const qs = searchParams?.toString();
      const pagePath = qs ? `${pathname}?${qs}` : pathname;
      window.gtag('config', 'G-EFZHJ13ZYG', {
        page_path: pagePath,
      });
    }
  }, [pathname, searchParams]);

  return null;
}

'use client';

import { useCallback, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/**
 * Drop-in replacement for react-router-dom's useSearchParams() in admin pages,
 * supporting functional updater calls like setSearchParams(prev => ...).
 */
export function useCompatSearchParams() {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const rawParams = useSearchParams();

  const searchParams = useMemo(
    () => new URLSearchParams(rawParams ? rawParams.toString() : ''),
    [rawParams]
  );

  const setSearchParams = useCallback(
    (updater, options = {}) => {
      const current = new URLSearchParams(rawParams ? rawParams.toString() : '');
      const next =
        typeof updater === 'function'
          ? updater(current)
          : new URLSearchParams(updater);
      const qs = next ? next.toString() : '';
      const url = qs ? `${pathname}?${qs}` : pathname;
      if (options.replace) {
        router.replace(url, { scroll: false });
      } else {
        router.push(url, { scroll: false });
      }
    },
    [pathname, rawParams, router]
  );

  return [searchParams, setSearchParams];
}

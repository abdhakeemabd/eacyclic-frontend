'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, ShoppingCart, Heart, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useUser } from '@/context/UserContext';

export default function MobileBottomNav() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const { getCartItemCount, likes = [], openCartDrawer, isDrawerOpen } = useCart();
  const { isAuthenticated, openAuthModal } = useUser();

  const cartCount = getCartItemCount();
  const wishlistCount = likes.length;

  const items = [
    {
      name: 'Home',
      icon: Home,
      active: !isDrawerOpen && pathname === '/',
      onClick: () => router.push('/'),
    },
    {
      name: 'Shop',
      icon: ShoppingBag,
      active:
        !isDrawerOpen &&
        (pathname === '/product' ||
          pathname.startsWith('/category/') ||
          pathname.startsWith('/product-view/')),
      onClick: () => router.push('/product'),
    },
    {
      name: 'Bag',
      icon: ShoppingCart,
      badge: cartCount,
      active: isDrawerOpen || pathname === '/cart' || pathname === '/checkout',
      onClick: () => {
        if (pathname === '/cart' || pathname === '/checkout') {
          router.push('/cart');
        } else {
          openCartDrawer();
        }
      },
    },
    {
      name: 'Saved',
      icon: Heart,
      badge: wishlistCount,
      active: !isDrawerOpen && pathname === '/wishlist',
      onClick: () => router.push(isAuthenticated ? '/profile?tab=wishlist' : '/wishlist'),
    },
    {
      name: 'Profile',
      icon: User,
      active: !isDrawerOpen && (pathname === '/profile' || pathname.startsWith('/orders')),
      onClick: () => {
        if (isAuthenticated) {
          router.push('/profile');
        } else {
          openAuthModal(() => router.push('/profile'));
        }
      },
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-3 inset-x-3 z-40 md:hidden pointer-events-none print:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="pointer-events-auto max-w-md mx-auto flex items-center justify-between gap-1 p-1.5 rounded-[32px] bg-[#14261c]/95 backdrop-blur-xl border border-white/12 shadow-[0_14px_38px_-10px_rgba(12,30,20,0.65)]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              type="button"
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className="relative flex-1 flex flex-col items-center justify-center py-2.5 px-1 rounded-[26px] cursor-pointer select-none transition-transform active:scale-95"
            >
              {item.active && (
                <motion.span
                  layoutId="publicMobileActivePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[26px] bg-gradient-to-b from-[#258057] via-[#176140] to-[#114a31] shadow-[0_8px_22px_-4px_rgba(23,97,64,0.65),inset_0_1px_1px_rgba(255,255,255,0.38)] ring-1 ring-white/20"
                />
              )}

              <span className="relative z-10 flex items-center justify-center">
                <Icon
                  size={20}
                  strokeWidth={item.active ? 2.2 : 1.8}
                  className={`transition-colors ${
                    item.active ? 'text-white' : 'text-emerald-100/65'
                  }`}
                />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-white text-[#134e35] text-[9px] font-black flex items-center justify-center shadow-xs">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </span>

              <span
                className={`relative z-10 mt-1 text-[10px] leading-none tracking-tight transition-colors ${
                  item.active ? 'text-white font-bold' : 'text-emerald-100/65 font-medium'
                }`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

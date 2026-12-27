import React from 'react';
import Cart from '@/views/cart';

export const metadata = {
  title: 'Shopping Bag',
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <Cart />;
}

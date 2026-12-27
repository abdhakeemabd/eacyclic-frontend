import React from 'react';
import Wishlist from '@/views/wishlist';

export const metadata = {
  title: 'My Wishlist',
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return <Wishlist />;
}

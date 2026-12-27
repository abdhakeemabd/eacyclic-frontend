import React from 'react';
import Checkout from '@/views/checkout';

export const metadata = {
  title: 'Checkout',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <Checkout />;
}

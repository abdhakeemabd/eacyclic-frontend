import React, { Suspense } from 'react';
import Profile from '@/component/profile';

export const metadata = {
  title: 'My Orders',
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#fbf9f6]" />}>
      <Profile />
    </Suspense>
  );
}

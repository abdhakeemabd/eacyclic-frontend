import React, { Suspense } from 'react';
import Profile from '@/component/profile';

export const metadata = {
  title: 'My Profile',
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#fbf9f6]" />}>
      <Profile />
    </Suspense>
  );
}

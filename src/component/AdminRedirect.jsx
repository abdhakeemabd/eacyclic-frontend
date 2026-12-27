'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '../context/AdminContext';

export default function AdminRedirect() {
  const router = useRouter();
  const { isAuthenticated, loading } = useAdmin();

  useEffect(() => {
    if (!loading) {
      router.replace(isAuthenticated ? '/admin/dashboard' : '/admin/login');
    }
  }, [isAuthenticated, loading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

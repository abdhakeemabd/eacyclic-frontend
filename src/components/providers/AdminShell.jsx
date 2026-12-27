'use client';

import React, { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import ProtectedRoute from '@/component/ProtectedRoute';
import AdminLayout from '@/component/AdminLayout';

export default function AdminShell({ children }) {
  const pathname = usePathname() || '/admin';
  const isUnprotected = pathname === '/admin' || pathname === '/admin/login';

  if (isUnprotected) {
    return children;
  }

  return (
    <ProtectedRoute>
      <AdminLayout>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          {children}
        </Suspense>
      </AdminLayout>
    </ProtectedRoute>
  );
}

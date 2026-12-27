'use client';

import React, { useEffect } from 'react';
import { AdminProvider } from '@/context/AdminContext';
import { UserProvider } from '@/context/UserContext';
import { ProductProvider } from '@/context/ProductContext';
import { CartProvider } from '@/context/CartContext';
import FeedbackHost from '@/components/shadcn/ui/feedback-host';
import { warmupBackend } from '@/utils/api';

export default function AppProviders({ children, initialProducts }) {
  useEffect(() => {
    warmupBackend();
  }, []);

  return (
    <AdminProvider>
      <UserProvider>
        <ProductProvider initialProducts={initialProducts}>
          <CartProvider>
            <FeedbackHost />
            {children}
          </CartProvider>
        </ProductProvider>
      </UserProvider>
    </AdminProvider>
  );
}

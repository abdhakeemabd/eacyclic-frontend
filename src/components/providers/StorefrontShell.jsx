'use client';

import React, { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/component/header';
import Footer from '@/component/footer';
import CartDrawer from '@/component/CartDrawer';
import AskCyWidget from '@/component/AskCyWidget';
import FloatingWhatsApp from '@/component/FloatingWhatsApp';
import MobileBottomNav from '@/component/MobileBottomNav';
import OTPLoginModal from '@/component/OTPLoginModal';
import ScrollToTop from '@/component/scrool-totop';
import GoogleAnalytics from '@/component/GoogleAnalytics';
import { useUser } from '@/context/UserContext';

export default function StorefrontShell({ children }) {
  const pathname = usePathname() || '/';
  const isAdmin = pathname.startsWith('/admin');
  const { authModalOpen, closeAuthModal, handleAuthModalSuccess } = useUser();

  return (
    <>
      <Suspense fallback={null}>
        <GoogleAnalytics />
        <ScrollToTop />
      </Suspense>

      {isAdmin ? (
        children
      ) : (
        <>
          <Header />
          {children}
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <AskCyWidget />
          <FloatingWhatsApp />
          <OTPLoginModal
            isOpen={authModalOpen}
            onClose={closeAuthModal}
            onSuccess={handleAuthModalSuccess}
          />
        </>
      )}
    </>
  );
}

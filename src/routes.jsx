import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';

import Header from './component/header';
import Footer from './component/footer';
import ScrollToTop from './component/scrool-totop';
import ProtectedRoute from './component/ProtectedRoute';
import AdminRedirect from './component/AdminRedirect';
import AdminLayout from './component/AdminLayout';
import '../src/assets/style/public.css';

import { AdminProvider } from './context/AdminContext';
import { CartProvider } from './context/CartContext';
import { UserProvider, useUser } from './context/UserContext';
import { ProductProvider } from './context/ProductContext';
import GoogleAnalytics from './component/GoogleAnalytics';
import OTPLoginModal from './component/OTPLoginModal';

// Eagerly loaded primary storefront & login pages (no second loading screen after splash)
import Home from './pages';
import About from './pages/about';
import Prodcut from './pages/prodcut';
import Contact from './pages/contact';
import Faq from './pages/faq';
import NotFound from './pages/not-found';
import AdminLogin from './pages/admin/AdminLogin';

// Lazy loaded secondary / heavy pages
const ProdcutView = lazy(() => import('./pages/prodcut-view'));
const Profile = lazy(() => import('./component/profile'));
const Cart = lazy(() => import('./pages/cart'));
const Wishlist = lazy(() => import('./pages/wishlist'));
const Checkout = lazy(() => import('./pages/checkout'));
const OrderStatus = lazy(() => import('./pages/order-status'));

// Lazy loaded admin dashboard pages (keeps heavy chart bundles split)
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminProductEditor = lazy(() => import('./pages/admin/AdminProductEditor'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminDelivery = lazy(() => import('./pages/admin/AdminDelivery'));
const AdminShipped = lazy(() => import('./pages/admin/AdminShipped'));
const AdminContacts = lazy(() => import('./pages/admin/AdminContacts'));
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'));
const OrderDetails = lazy(() => import('./pages/admin/OrderDetails'));

import AskCyWidget from './component/AskCyWidget';
import FloatingWhatsApp from './component/FloatingWhatsApp';
import CartDrawer from './component/CartDrawer';
import FeedbackHost from '@/components/shadcn/ui/feedback-host';

// Layout wrapper for public pages
function PublicLayout({ children }) {
  const { authModalOpen, closeAuthModal, handleAuthModalSuccess } = useUser();
  return (
    <>
      <Header />
      <Suspense fallback={<div className="min-h-[70vh] bg-[#fbf9f6]" />}>
        {children}
      </Suspense>
      <Footer />
      <CartDrawer />
      <AskCyWidget />
      <FloatingWhatsApp />
      <OTPLoginModal
        isOpen={authModalOpen}
        onClose={closeAuthModal}
        onSuccess={handleAuthModalSuccess}
      />
    </>
  );
}

// Layout wrapper for Admin pages
function AdminLayoutWrapper() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </AdminLayout>
    </ProtectedRoute>
  );
}

function HomeRoutes() {
  return (
    <AdminProvider>
      <UserProvider>
        <ProductProvider>
          <CartProvider>
            <BrowserRouter>
              <GoogleAnalytics />
              <ScrollToTop />
              <FeedbackHost />
              <Suspense fallback={null}>
                <Routes>
                  <Route path='/admin' element={<AdminRedirect />} />
                  <Route path='/admin/login' element={<AdminLogin />} />
                  
                  {/* Admin Routes - Wrapped in Layout to preserve state */}
                  <Route element={<AdminLayoutWrapper />}>
                    <Route path='/admin/dashboard' element={<AdminDashboard />} />
                    <Route path='/admin/products' element={<AdminProducts />} />
                    <Route path='/admin/products/add' element={<AdminProductEditor />} />
                    <Route path='/admin/products/create' element={<AdminProductEditor />} />
                    <Route path='/admin/products/new' element={<AdminProductEditor />} />
                    <Route path='/admin/products/edit/:id' element={<AdminProductEditor />} />
                    <Route path='/admin/orders' element={<AdminOrders />} />
                    <Route path='/admin/shipped' element={<AdminShipped />} />
                    <Route path='/admin/orders/:orderId' element={<OrderDetails />} />
                    <Route path='/admin/delivery' element={<AdminDelivery />} />
                    <Route path='/admin/contacts' element={<AdminContacts />} />
                    <Route path='/admin/profile' element={<AdminProfile />} />
                  </Route>

                  {/* Public Routes - With Header/Footer */}
                  <Route path='/' element={<PublicLayout><Home /></PublicLayout>} />
                  <Route path='/about' element={<PublicLayout><About /></PublicLayout>} />
                  <Route path='/product' element={<PublicLayout><Prodcut /></PublicLayout>} />
                  <Route path='/product-view/:id' element={<PublicLayout><ProdcutView /></PublicLayout>} />
                  <Route path='/cart' element={<PublicLayout><Cart /></PublicLayout>} />
                  <Route path='/wishlist' element={<PublicLayout><Wishlist /></PublicLayout>} />
                  <Route path='/faq' element={<PublicLayout><Faq /></PublicLayout>} />

                  <Route path='/contact' element={<PublicLayout><Contact /></PublicLayout>} />
                  <Route path='/profile' element={<PublicLayout><Profile /></PublicLayout>} />
                  <Route path='/checkout' element={<PublicLayout><Checkout /></PublicLayout>} />
                  <Route path='/order-status/:orderId' element={<PublicLayout><OrderStatus /></PublicLayout>} />
                  <Route path='/orders/:orderId' element={<PublicLayout><OrderStatus /></PublicLayout>} />
                  <Route path='/orders' element={<PublicLayout><Profile /></PublicLayout>} />
                  <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </CartProvider>
        </ProductProvider>
      </UserProvider>
    </AdminProvider>
  )
}

export default HomeRoutes

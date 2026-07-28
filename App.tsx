import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider, useShop } from './context/ShopContext';

// Common UI
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { IslamicPatternBg } from './components/common/IslamicPatternBg';
import { ToastContainer } from './components/common/ToastContainer';
import { QuickViewModal } from './components/common/QuickViewModal';

// Home Page Blocks
import { HeroSlider } from './components/home/HeroSlider';
import { FlashSale } from './components/home/FlashSale';
import { CategoryGrid } from './components/home/CategoryGrid';
import { FeaturedProducts } from './components/home/FeaturedProducts';
import { IslamicCollections } from './components/home/IslamicCollections';
import { CustomerReviews } from './components/home/CustomerReviews';
import { InstagramGallery } from './components/home/InstagramGallery';

// Catalog & Product
import { ShopPage } from './components/shop/ShopPage';
import { CategoriesPage } from './components/shop/CategoriesPage';
import { ProductDetailsPage } from './components/product/ProductDetailsPage';

// Cart & Checkout
import { CartPage } from './components/cart/CartPage';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { OrderConfirmationPage } from './components/checkout/OrderConfirmationPage';

// User & Admin
import { CustomerDashboard } from './components/dashboard/CustomerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AuthModal } from './components/auth/AuthModal';

// Static Info
import { 
  WishlistPage, 
  ContactPage, 
  AboutPage, 
  FAQPage, 
  TermsPage 
} from './components/pages/StaticPages';

const MainContent: React.FC = () => {
  const { currentView, selectedProductId, selectedOrderId, isCartDrawerOpen, setIsCartDrawerOpen } = useShop();

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative transition-colors duration-300 selection:bg-emerald-700 selection:text-white">
      
      {/* Background Ornaments */}
      <IslamicPatternBg />

      {/* Sticky Header Navbar */}
      <Navbar onOpenAuthModal={() => setIsAuthModalOpen(true)} />

      {/* Main View Router */}
      <main className="flex-1 relative z-10">
        
        {/* View 1: Home Page */}
        {currentView === 'home' && (
          <div className="space-y-0">
            <HeroSlider />
            <FlashSale />
            <CategoryGrid />
            <FeaturedProducts />
            <IslamicCollections />
            <CustomerReviews />
            <InstagramGallery />
          </div>
        )}

        {/* View 2: Shop Catalog Page */}
        {currentView === 'shop' && <ShopPage />}

        {/* View 3: Categories Page */}
        {currentView === 'categories' && <CategoriesPage />}

        {/* View 4: Product Detail Page */}
        {currentView === 'product-detail' && selectedProductId && (
          <ProductDetailsPage productId={selectedProductId} />
        )}

        {/* View 5: Cart Page */}
        {currentView === 'cart' && <CartPage />}

        {/* View 6: Checkout Page */}
        {currentView === 'checkout' && <CheckoutPage />}

        {/* View 7: Order Confirmation */}
        {currentView === 'order-confirmation' && selectedOrderId && (
          <OrderConfirmationPage orderId={selectedOrderId} />
        )}

        {/* View 8: Wishlist Page */}
        {currentView === 'wishlist' && <WishlistPage />}

        {/* View 9: Customer Dashboard */}
        {currentView === 'dashboard' && <CustomerDashboard />}

        {/* View 10: Admin Control Dashboard */}
        {currentView === 'admin' && <AdminDashboard />}

        {/* View 11: Contact Page */}
        {currentView === 'contact' && <ContactPage />}

        {/* View 12: About Us Page */}
        {currentView === 'about' && <AboutPage />}

        {/* View 13: FAQ Page */}
        {currentView === 'faq' && <FAQPage />}

        {/* View 14: Terms & Conditions */}
        {currentView === 'terms' && <TermsPage />}

      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Side Cart Drawer */}
      <CartDrawer isOpen={isCartDrawerOpen} onClose={() => setIsCartDrawerOpen(false)} />

      {/* Quick View Product Modal */}
      <QuickViewModal />

      {/* Global Toast Notification Container */}
      <ToastContainer />

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ShopProvider>
          <MainContent />
        </ShopProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

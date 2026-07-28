import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, WishlistItem, Coupon, CategoryId } from '../types';
import { PRODUCTS, COUPONS } from '../data/mockData';

export type Currency = 'BDT' | 'USD';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: WishlistItem[];
  currency: Currency;
  activeCoupon: Coupon | null;
  quickViewProduct: Product | null;
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  toasts: ToastMessage[];
  currentView: string;
  selectedProductId: string | null;
  selectedOrderId: string | null;
  
  // Actions
  setCurrency: (c: Currency) => void;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: CategoryId | 'all') => void;
  setQuickViewProduct: (p: Product | null) => void;
  setCurrentView: (view: string, productId?: string, orderId?: string) => void;
  
  addToCart: (product: Product, quantity?: number, selectedSize?: string, selectedColor?: string) => void;
  removeFromCart: (productId: string, selectedSize?: string, selectedColor?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedSize?: string, selectedColor?: string) => void;
  clearCart: () => void;
  
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  
  applyCoupon: (code: string) => { success: boolean; message: string; discount?: number };
  removeCoupon: () => void;
  
  formatPrice: (amountInBDT: number) => string;
  getCartTotal: () => { subtotal: number; shippingFee: number; discount: number; total: number };
  
  showToast: (title: string, message?: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Product management for Admin
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const BDT_TO_USD = 0.0083; // 1 BDT = 0.0083 USD (~120 BDT/USD)

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sunnah_shop_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sunnah_shop_cart');
    return saved ? JSON.parse(saved) : [
      {
        product: PRODUCTS[0],
        quantity: 1,
        selectedSize: 'L (40)',
        selectedColor: 'Emerald Green'
      },
      {
        product: PRODUCTS[1],
        quantity: 1,
        selectedSize: '12ml Crystal Bottle'
      }
    ];
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem('sunnah_shop_wishlist');
    return saved ? JSON.parse(saved) : [
      { product: PRODUCTS[2], addedAt: '2026-07-25' },
      { product: PRODUCTS[4], addedAt: '2026-07-26' }
    ];
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('sunnah_shop_currency');
    return (saved as Currency) || 'BDT';
  });

  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(() => {
    return COUPONS[0]; // SUNNAH10 applied by default for preview sweetness
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  
  // Navigation State for single-app SPA routing
  const [currentView, setCurrentViewInternal] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_currency', currency);
  }, [currency]);

  const setCurrentView = (view: string, productId?: string, orderId?: string) => {
    setCurrentViewInternal(view);
    if (productId) setSelectedProductId(productId);
    if (orderId) setSelectedOrderId(orderId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (title: string, message?: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = 'toast-' + Date.now();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToCart = (product: Product, quantity = 1, selectedSize?: string, selectedColor?: string) => {
    const size = selectedSize || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined);
    const color = selectedColor || (product.colors && product.colors.length > 0 ? product.colors[0].name : undefined);

    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });

    showToast('Added to Cart', `${product.name} (x${quantity}) added to your shopping bag.`);
  };

  const removeFromCart = (productId: string, selectedSize?: string, selectedColor?: string) => {
    setCart(prev => prev.filter(item => {
      const matchProduct = item.product.id === productId;
      const matchSize = selectedSize ? item.selectedSize === selectedSize : true;
      const matchColor = selectedColor ? item.selectedColor === selectedColor : true;
      return !(matchProduct && matchSize && matchColor);
    }));
    showToast('Item Removed', 'Product removed from your cart.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number, selectedSize?: string, selectedColor?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize, selectedColor);
      return;
    }

    setCart(prev => prev.map(item => {
      const matchProduct = item.product.id === productId;
      const matchSize = selectedSize ? item.selectedSize === selectedSize : true;
      const matchColor = selectedColor ? item.selectedColor === selectedColor : true;
      if (matchProduct && matchSize && matchColor) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some(item => item.product.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(item => item.product.id !== product.id));
      showToast('Wishlist Updated', `${product.name} removed from your wishlist.`, 'info');
    } else {
      setWishlist(prev => [...prev, { product, addedAt: new Date().toISOString().split('T')[0] }]);
      showToast('Added to Wishlist', `${product.name} saved to your wishlist.`);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.product.id === productId);
  };

  const applyCoupon = (code: string) => {
    const found = COUPONS.find(c => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);
    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }

    const { subtotal } = getCartTotalRaw();
    if (subtotal < found.minSpend) {
      return { 
        success: false, 
        message: `Minimum spend of ${formatPrice(found.minSpend)} required for coupon ${found.code}.` 
      };
    }

    setActiveCoupon(found);
    showToast('Coupon Applied!', `${found.code} applied successfully!`, 'success');
    return { success: true, message: 'Coupon applied successfully!' };
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    showToast('Coupon Removed', 'Coupon code has been cleared.', 'info');
  };

  const formatPrice = (amountInBDT: number) => {
    if (currency === 'USD') {
      const usd = amountInBDT * BDT_TO_USD;
      return `$${usd.toFixed(2)}`;
    }
    return `৳${amountInBDT.toLocaleString('en-BD')}`;
  };

  const getCartTotalRaw = () => {
    const subtotal = cart.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    let shippingFee = subtotal > 0 ? (subtotal >= 3000 ? 0 : 60) : 0; // Free shipping over 3000
    let discount = 0;

    if (activeCoupon && subtotal >= activeCoupon.minSpend) {
      discount = (subtotal * activeCoupon.discountPercentage) / 100;
      if (activeCoupon.maxDiscount && discount > activeCoupon.maxDiscount) {
        discount = activeCoupon.maxDiscount;
      }
    }

    const total = Math.max(0, subtotal + shippingFee - discount);
    return { subtotal, shippingFee, discount, total };
  };

  const getCartTotal = () => {
    return getCartTotalRaw();
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
    showToast('Product Added', `${product.name} created successfully.`);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    showToast('Product Updated', `${updatedProduct.name} saved.`);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product Deleted', 'Product removed from catalog.', 'warning');
  };

  return (
    <ShopContext.Provider value={{
      products,
      cart,
      wishlist,
      currency,
      activeCoupon,
      quickViewProduct,
      searchQuery,
      selectedCategory,
      toasts,
      currentView,
      selectedProductId,
      selectedOrderId,
      setCurrency,
      setSearchQuery,
      setSelectedCategory,
      setQuickViewProduct,
      setCurrentView,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      applyCoupon,
      removeCoupon,
      formatPrice,
      getCartTotal,
      showToast,
      removeToast,
      addProduct,
      updateProduct,
      deleteProduct
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

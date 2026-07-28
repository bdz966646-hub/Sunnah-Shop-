import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { CATEGORIES } from '../../data/mockData';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Sun, 
  Moon, 
  PhoneCall, 
  ChevronDown, 
  Flame, 
  Shield, 
  LogOut, 
  Package, 
  X,
  SlidersHorizontal,
  Sparkles,
  Menu,
  Check
} from 'lucide-react';

export const Navbar: React.FC<{ onOpenCart: () => void }> = ({ onOpenCart }) => {
  const { 
    cart, 
    wishlist, 
    currency, 
    setCurrency, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    products,
    setCurrentView,
    currentView,
    getCartTotal,
    formatPrice
  } = useShop();

  const { user, isAuthenticated, logout, role, switchRole } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotals = getCartTotal();

  // Search Results
  const filteredSearchProducts = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-emerald-950/10 dark:border-slate-800 shadow-sm transition-colors">
      
      {/* 1. Top Announcement & Settings Bar */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-2 px-4 border-b border-emerald-800/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          <div className="flex items-center gap-4 text-emerald-200">
            <span className="flex items-center gap-1.5 font-medium">
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
              Hotline: <strong className="text-white">+880 9612-345678</strong>
            </span>
            <span className="hidden sm:inline text-emerald-600">|</span>
            <span className="hidden sm:inline font-light text-emerald-300">
              ✨ Free Shipping on BD Orders Over ৳3,000!
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Admin / Customer Quick Switcher for Demo */}
            <div className="flex items-center gap-1 bg-emerald-900/80 px-2 py-0.5 rounded-full border border-emerald-700/50 text-[11px]">
              <span className="text-emerald-300">Mode:</span>
              <button
                onClick={() => switchRole('customer')}
                className={`px-1.5 py-0.5 rounded font-semibold transition-all ${
                  role === 'customer' ? 'bg-amber-400 text-slate-950 shadow-xs' : 'text-emerald-200 hover:text-white'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => switchRole('admin')}
                className={`px-1.5 py-0.5 rounded font-semibold transition-all ${
                  role === 'admin' ? 'bg-amber-400 text-slate-950 shadow-xs' : 'text-emerald-200 hover:text-white'
                }`}
              >
                Admin ⚡
              </button>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center gap-1 bg-emerald-900/60 px-2 py-0.5 rounded-lg border border-emerald-800/60">
              <button
                onClick={() => setCurrency('BDT')}
                className={`px-1 rounded text-[11px] font-bold ${currency === 'BDT' ? 'text-amber-400' : 'text-emerald-300'}`}
              >
                BDT ৳
              </button>
              <span className="text-emerald-700">|</span>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-1 rounded text-[11px] font-bold ${currency === 'USD' ? 'text-amber-400' : 'text-emerald-300'}`}
              >
                USD $
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1 text-emerald-200 hover:text-amber-400 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main Brand Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-3 group text-left shrink-0"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 flex items-center justify-center text-amber-400 shadow-md shadow-emerald-900/20 border border-amber-500/30 group-hover:scale-105 transition-transform">
            <span className="text-xl font-black font-serif">S</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-emerald-950 dark:text-emerald-400 font-serif">
                Sunnah<span className="text-amber-500 font-sans ml-1">Shop</span>
              </h1>
            </div>
            <p className="text-[10px] font-medium tracking-widest text-emerald-700 dark:text-emerald-300 uppercase">
              Premium Islamic Lifestyle Store
            </p>
          </div>
        </button>

        {/* Search Bar with Autocomplete */}
        <div ref={searchRef} className="relative flex-1 max-w-xl hidden md:block">
          <div className="flex items-center border-2 border-emerald-900/15 dark:border-slate-700 focus-within:border-emerald-600 dark:focus-within:border-emerald-500 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-800/80 transition-all shadow-xs">
            
            {/* Category Dropdown inside search */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="px-3 py-2.5 bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Search Panjabi, Attar, Jubba, Dates, Prayer Mats..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full px-3 py-2.5 text-xs text-slate-900 dark:text-white bg-transparent outline-none placeholder:text-slate-400"
            />

            {searchQuery ? (
              <button 
                onClick={() => setSearchQuery('')}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={() => setCurrentView('shop')}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-medium flex items-center justify-center transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Popup */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50">
              {filteredSearchProducts.length > 0 ? (
                <div className="p-2 divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Product Suggestions ({filteredSearchProducts.length})
                  </div>
                  {filteredSearchProducts.map(product => (
                    <div
                      key={product.id}
                      onClick={() => {
                        setCurrentView('product-detail', product.id);
                        setIsSearchOpen(false);
                      }}
                      className="p-2.5 hover:bg-emerald-50 dark:hover:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer transition-colors"
                    >
                      <img 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="w-10 h-10 object-cover rounded-lg border border-slate-200 dark:border-slate-700" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {product.name}
                        </p>
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                          {formatPrice(product.discountPrice || product.price)}
                        </span>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      setCurrentView('shop');
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-center py-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    View All Results for "{searchQuery}" &rarr;
                  </button>
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  No matching products found for "{searchQuery}".
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Wishlist */}
          <button
            onClick={() => setCurrentView('wishlist')}
            className="relative p-2.5 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Drawer Toggle */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 py-2 px-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-900/15 dark:border-emerald-800/40 rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors group"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-emerald-800 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
              {cartTotalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartTotalItems}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider leading-none">Bag</p>
              <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300 leading-tight">
                {formatPrice(cartTotals.total)}
              </p>
            </div>
          </button>

          {/* User Account / Profile */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-600 transition-colors"
            >
              {isAuthenticated && user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-lg object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-800 dark:text-emerald-400">
                  <User className="w-4 h-4" />
                </div>
              )}
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
            </button>

            {/* Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 text-xs">
                {isAuthenticated ? (
                  <>
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 rounded font-semibold text-[10px] capitalize">
                        {role} Account
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentView(role === 'admin' ? 'admin' : 'dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-emerald-50 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium"
                    >
                      <Package className="w-4 h-4 text-emerald-600" />
                      {role === 'admin' ? 'Admin Control Panel' : 'Customer Dashboard'}
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView('dashboard', undefined, 'orders');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-emerald-50 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium"
                    >
                      <Package className="w-4 h-4 text-amber-500" />
                      My Orders & Tracking
                    </button>

                    <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 font-medium flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="p-3 text-center">
                    <p className="text-slate-600 dark:text-slate-300 font-semibold mb-2">Welcome to Sunnah Shop</p>
                    <button
                      onClick={() => {
                        setCurrentView('login');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl mb-2 transition-colors"
                    >
                      Sign In / Register
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700"
          >
            <Menu className="w-6 h-6" />
          </button>

        </div>

      </div>

      {/* 3. Bottom Category Navigation Links */}
      <nav className="bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200/60 dark:border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between overflow-x-auto text-xs font-semibold">
          
          <div className="flex items-center gap-1 py-1">
            
            <button
              onClick={() => {
                setSelectedCategory('all');
                setCurrentView('home');
              }}
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentView === 'home' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-200 hover:text-emerald-700'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => {
                setSelectedCategory('all');
                setCurrentView('shop');
              }}
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentView === 'shop' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-200 hover:text-emerald-700'
              }`}
            >
              Shop Catalog
            </button>

            <button
              onClick={() => setCurrentView('categories')}
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentView === 'categories' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-200 hover:text-emerald-700'
              }`}
            >
              All Categories
            </button>

            {/* Featured Links */}
            <button
              onClick={() => {
                setSelectedCategory('panjabi');
                setCurrentView('shop');
              }}
              className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700 transition-colors"
            >
              Panjabi
            </button>

            <button
              onClick={() => {
                setSelectedCategory('jubba');
                setCurrentView('shop');
              }}
              className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700 transition-colors"
            >
              Jubba
            </button>

            <button
              onClick={() => {
                setSelectedCategory('attar');
                setCurrentView('shop');
              }}
              className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700 transition-colors"
            >
              Attar & Oud
            </button>

            <button
              onClick={() => {
                setSelectedCategory('prayer-mats');
                setCurrentView('shop');
              }}
              className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700 transition-colors"
            >
              Prayer Mats
            </button>

            <button
              onClick={() => {
                setSelectedCategory('hijab');
                setCurrentView('shop');
              }}
              className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700 transition-colors"
            >
              Hijab & Niqab
            </button>

            <button
              onClick={() => {
                setSelectedCategory('dates');
                setCurrentView('shop');
              }}
              className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-700 transition-colors"
            >
              Madinah Dates
            </button>

          </div>

          <div className="flex items-center gap-2 py-1">
            <button
              onClick={() => setCurrentView('shop')}
              className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-lg shadow-xs flex items-center gap-1 hover:brightness-105 transition-all text-[11px]"
            >
              <Flame className="w-3.5 h-3.5 fill-slate-950" />
              Flash Sale
            </button>

            {role === 'admin' && (
              <button
                onClick={() => setCurrentView('admin')}
                className="px-3 py-1.5 bg-emerald-950 text-amber-400 border border-amber-500/40 font-bold rounded-lg flex items-center gap-1 hover:bg-emerald-900 transition-all text-[11px]"
              >
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                Admin Panel
              </button>
            )}
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 space-y-3">
          
          {/* Mobile Search */}
          <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 bg-slate-50 dark:bg-slate-800">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-transparent outline-none text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold pt-2">
            <button
              onClick={() => { setCurrentView('home'); setIsMobileMenuOpen(false); }}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-left"
            >
              Home
            </button>
            <button
              onClick={() => { setCurrentView('shop'); setIsMobileMenuOpen(false); }}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-left"
            >
              Shop All Products
            </button>
            <button
              onClick={() => { setCurrentView('categories'); setIsMobileMenuOpen(false); }}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-left"
            >
              Categories
            </button>
            <button
              onClick={() => { setCurrentView('dashboard'); setIsMobileMenuOpen(false); }}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-left"
            >
              My Dashboard
            </button>
            {role === 'admin' && (
              <button
                onClick={() => { setCurrentView('admin'); setIsMobileMenuOpen(false); }}
                className="p-2 bg-amber-500 text-slate-950 font-bold rounded-lg text-left col-span-2"
              >
                Admin Control Panel
              </button>
            )}
          </div>

        </div>
      )}

    </header>
  );
};

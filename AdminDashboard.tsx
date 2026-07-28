import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { CATEGORIES } from '../../data/mockData';
import { Product, Order, CategoryId } from '../../types';
import { 
  ShieldCheck, 
  DollarSign, 
  Package, 
  ShoppingBag, 
  Users, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Search, 
  Tag, 
  RefreshCw,
  Sparkles
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { products, addProduct, removeProduct, coupons, addCoupon, formatPrice, setCurrentView } = useShop();
  const { orders, role } = useAuth();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'coupons'>('overview');

  // New Product Form State
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('2500');
  const [prodDiscountPrice, setProdDiscountPrice] = useState('2100');
  const [prodCategory, setProdCategory] = useState<CategoryId>('panjabi');
  const [prodImage, setProdImage] = useState('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop');
  const [prodDesc, setProdDesc] = useState('Premium Royal Islamic Wear made from high grade breathable material.');
  const [prodStock, setProdStock] = useState('25');

  // New Coupon Form State
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponPercent, setCouponPercent] = useState('15');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 38450);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName) return;

    const catObj = CATEGORIES.find(c => c.id === prodCategory);

    const newProd: Product = {
      id: 'prod-' + Date.now(),
      name: prodName,
      slug: prodName.toLowerCase().replace(/\s+/g, '-'),
      sku: 'SKU-' + Math.floor(1000 + Math.random() * 9000),
      price: Number(prodPrice),
      discountPrice: prodDiscountPrice ? Number(prodDiscountPrice) : undefined,
      categoryId: prodCategory,
      categoryName: catObj?.name || 'Islamic Wear',
      images: [prodImage],
      description: prodDesc,
      highlights: ['100% Premium Quality', 'Sunnah Inspired Design', 'Breathable Fabric'],
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: [{ name: 'Royal Emerald', hex: '#0F8B4C' }],
      stock: Number(prodStock),
      rating: 5.0,
      reviewCount: 1,
      isFeatured: true,
      isBestSeller: true,
      tags: ['new', 'royal', prodCategory]
    };

    addProduct(newProd);
    setIsAddProductOpen(false);
    setProdName('');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    addCoupon({
      id: 'coup-' + Date.now(),
      code: couponCode.toUpperCase(),
      discountPercentage: Number(couponPercent),
      minOrderAmount: 1000,
      expiryDate: '2026-12-31',
      isActive: true,
      description: `${couponPercent}% OFF Special Promotion Code`
    });
    setCouponCode('');
    setIsAddCouponOpen(false);
  };

  return (
    <div className="py-10 bg-slate-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-2xl mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-amber-500/30 mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Sunnah Shop Executive Panel
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">
              Admin Control Dashboard
            </h1>
          </div>

          <button
            onClick={() => setCurrentView('home')}
            className="py-2.5 px-5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl border border-slate-700"
          >
            Back to Customer Store
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto p-1 bg-slate-800/80 rounded-2xl mb-8 border border-slate-700/60">
          {[
            { id: 'overview', label: 'Overview & Stats', icon: DollarSign },
            { id: 'products', label: `Manage Products (${products.length})`, icon: Package },
            { id: 'orders', label: `Orders (${orders.length + 12})`, icon: ShoppingBag },
            { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-3 text-xs font-bold rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-emerald-700 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 text-amber-400" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/60 shadow-xl">
                <span className="text-xs text-amber-400 font-bold uppercase">Total Revenue</span>
                <p className="text-3xl font-black font-sans text-emerald-400 mt-2">{formatPrice(totalRevenue)}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">+18.4% from last month</span>
              </div>

              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/60 shadow-xl">
                <span className="text-xs text-emerald-400 font-bold uppercase">Total Orders</span>
                <p className="text-3xl font-black text-white mt-2">{orders.length + 42}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">98% Fulfillment Rate</span>
              </div>

              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/60 shadow-xl">
                <span className="text-xs text-amber-400 font-bold uppercase">Catalog Items</span>
                <p className="text-3xl font-black text-white mt-2">{products.length}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">15 Active Categories</span>
              </div>

              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/60 shadow-xl">
                <span className="text-xs text-emerald-400 font-bold uppercase">Total Registered Users</span>
                <p className="text-3xl font-black text-white mt-2">1,240</p>
                <span className="text-[10px] text-slate-400 mt-1 block">Verified Customer DB</span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/60 shadow-xl">
              <h3 className="font-bold text-base text-white font-serif mb-4">Latest Store Activity</h3>
              <div className="divide-y divide-slate-700/60 text-xs text-slate-300">
                {orders.slice(0, 5).map(ord => (
                  <div key={ord.id} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono font-bold text-white">{ord.orderNumber}</span>
                      <p className="text-[10px] text-slate-400">{ord.shippingAddress.fullName} • {ord.paymentMethod.toUpperCase()}</p>
                    </div>
                    <span className="font-bold text-emerald-400">{formatPrice(ord.total)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-serif">Product Catalog Inventory</h3>
              <button
                onClick={() => setIsAddProductOpen(!isAddProductOpen)}
                className="py-2.5 px-5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add New Item
              </button>
            </div>

            {/* Add Product Drawer / Form */}
            {isAddProductOpen && (
              <form onSubmit={handleCreateProduct} className="bg-slate-800 p-6 rounded-3xl border border-emerald-500/40 shadow-2xl space-y-4 text-xs">
                <h4 className="font-bold text-emerald-400 uppercase tracking-wider text-sm">Add New Sunnah Product</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold block mb-1">Product Title *</label>
                    <input
                      type="text"
                      required
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Category *</label>
                    <select
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl outline-none"
                    >
                      {CATEGORIES.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Regular Price (৳) *</label>
                    <input
                      type="number"
                      required
                      value={prodPrice}
                      onChange={(e) => setProdPrice(e.target.value)}
                      className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Discount Price (৳)</label>
                    <input
                      type="number"
                      value={prodDiscountPrice}
                      onChange={(e) => setProdDiscountPrice(e.target.value)}
                      className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="font-bold block mb-1">Image URL *</label>
                    <input
                      type="url"
                      required
                      value={prodImage}
                      onChange={(e) => setProdImage(e.target.value)}
                      className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="py-3 px-8 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Publish Product to Live Store
                </button>
              </form>
            )}

            {/* Product Table */}
            <div className="bg-slate-800/90 rounded-3xl border border-slate-700/60 overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-950 text-slate-400 uppercase">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/60">
                  {products.map(p => (
                    <tr key={p.id}>
                      <td className="p-4 flex items-center gap-3">
                        <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded-xl border border-slate-700" referrerPolicy="no-referrer" />
                        <div>
                          <p className="font-bold text-white">{p.name}</p>
                          <span className="text-[10px] text-slate-400">SKU: {p.sku}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-300">{p.categoryName}</td>
                      <td className="p-4 font-bold text-emerald-400">{formatPrice(p.discountPrice || p.price)}</td>
                      <td className="p-4 text-slate-300">{p.stock} units</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => removeProduct(p.id)}
                          className="p-2 text-rose-400 hover:text-rose-300 rounded-lg bg-rose-950/40"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* Coupons Tab */}
        {activeTab === 'coupons' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-serif">Promo Coupon Codes</h3>
              <button
                onClick={() => setIsAddCouponOpen(!isAddCouponOpen)}
                className="py-2.5 px-5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Create Coupon
              </button>
            </div>

            {isAddCouponOpen && (
              <form onSubmit={handleCreateCoupon} className="bg-slate-800 p-6 rounded-3xl border border-amber-500/40 space-y-3 text-xs">
                <input
                  type="text"
                  placeholder="Coupon Code (e.g. EID2026)"
                  required
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-700 font-mono font-bold uppercase rounded-xl"
                />
                <input
                  type="number"
                  placeholder="Discount Percentage (e.g. 15)"
                  required
                  value={couponPercent}
                  onChange={(e) => setCouponPercent(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl"
                />
                <button type="submit" className="py-2.5 px-6 bg-amber-500 text-slate-950 font-bold rounded-xl">Save Promo Code</button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {coupons.map(c => (
                <div key={c.id} className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-xs">
                  <span className="font-mono font-bold text-amber-400 text-base">{c.code}</span>
                  <p className="text-slate-300 font-bold mt-1">{c.discountPercentage}% OFF</p>
                  <p className="text-slate-400 text-[10px]">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

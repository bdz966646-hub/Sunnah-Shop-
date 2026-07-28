import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../shop/ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';

type TabType = 'featured' | 'bestsellers' | 'newarrivals' | 'trending';

export const FeaturedProducts: React.FC = () => {
  const { products, setCurrentView } = useShop();
  const [activeTab, setActiveTab] = useState<TabType>('featured');

  const filteredProducts = products.filter(p => {
    if (activeTab === 'featured') return p.isFeatured;
    if (activeTab === 'bestsellers') return p.isBestSeller;
    if (activeTab === 'newarrivals') return p.isNewArrival;
    if (activeTab === 'trending') return p.isTrending;
    return true;
  }).slice(0, 8);

  return (
    <section className="py-12 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
          
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 fill-amber-400" />
              <span>Handpicked Perfection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif tracking-tight">
              Curated Islamic Showcase
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            {[
              { id: 'featured', label: 'Featured' },
              { id: 'bestsellers', label: 'Best Sellers' },
              { id: 'newarrivals', label: 'New Arrivals' },
              { id: 'trending', label: 'Trending' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 text-center">
          <button
            onClick={() => setCurrentView('shop')}
            className="py-3.5 px-8 bg-slate-900 dark:bg-slate-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg border border-slate-700 inline-flex items-center gap-2 transition-all hover:scale-105"
          >
            Browse Full Catalog ({products.length} Items)
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

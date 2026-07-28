import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/mockData';
import { CategoryId } from '../../types';
import { LayoutGrid, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const CategoryGrid: React.FC = () => {
  const { setSelectedCategory, setCurrentView } = useShop();

  const handleCategoryClick = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setCurrentView('shop');
  };

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1">
              <LayoutGrid className="w-4 h-4 text-amber-500" />
              <span>Explore Sunnah Collections</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif tracking-tight">
              Shop By Category
            </h2>
          </div>

          <button
            onClick={() => setCurrentView('categories')}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 flex items-center gap-1 transition-colors"
          >
            View All 15 Categories
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => handleCategoryClick(cat.id)}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl p-3 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all text-center flex flex-col items-center justify-between"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100 dark:bg-slate-950">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {cat.banglaName && (
                  <span className="absolute bottom-2 right-2 text-[10px] bg-slate-950/80 text-amber-300 px-2 py-0.5 rounded backdrop-blur-xs font-serif">
                    {cat.banglaName}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  {cat.itemCount} Items
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

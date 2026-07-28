import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/mockData';
import { LayoutGrid, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const CategoriesPage: React.FC = () => {
  const { setSelectedCategory, setCurrentView } = useShop();

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white p-8 rounded-3xl border border-amber-500/30 shadow-xl mb-10 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-amber-500/30">
            Islamic Product Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif text-white mt-3">
            Explore All 15 Categories
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            From silk embroidered Panjabi to non-alcoholic Royal Oud Attar, memory foam Turkish prayer mats, and organic Madinah dates.
          </p>
        </div>

        {/* 15 Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {CATEGORIES.map(cat => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -6 }}
              onClick={() => {
                setSelectedCategory(cat.id);
                setCurrentView('shop');
              }}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />

                {cat.banglaName && (
                  <span className="absolute top-3 right-3 text-xs font-serif bg-slate-950/80 text-amber-300 font-bold px-2.5 py-1 rounded-md border border-amber-500/30 backdrop-blur-xs">
                    {cat.banglaName}
                  </span>
                )}

                <div className="absolute bottom-3 left-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-md">
                    {cat.itemCount} Products
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-900 dark:group-hover:text-emerald-300">
                  <span>Browse Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

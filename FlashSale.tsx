import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../shop/ProductCard';
import { Flame, Clock, ArrowRight } from 'lucide-react';

export const FlashSale: React.FC = () => {
  const { products, setCurrentView } = useShop();

  const flashSaleProducts = products.filter(p => p.isFlashSale).slice(0, 4);

  // Timer logic for 14 hours 28 mins
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 28,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent border-y border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-2xl shadow-md flex items-center justify-center">
              <Flame className="w-6 h-6 fill-slate-950" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif tracking-tight flex items-center gap-2">
                Flash Deals & Special Offers
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Limited quantity remaining! Exclusive discounts on bestsellers.
              </p>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-2xl border border-amber-500/40 shadow-lg">
            <Clock className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider mr-1">Ends In:</span>
            
            <div className="flex items-center gap-1 font-mono text-sm font-black">
              <span className="bg-slate-800 px-2 py-1 rounded text-amber-300">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span>:</span>
              <span className="bg-slate-800 px-2 py-1 rounded text-amber-300">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span>:</span>
              <span className="bg-slate-800 px-2 py-1 rounded text-amber-300">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashSaleProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Flash Sales Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setCurrentView('shop')}
            className="py-3 px-8 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md inline-flex items-center gap-2 transition-all hover:scale-105"
          >
            Explore All Flash Deals
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

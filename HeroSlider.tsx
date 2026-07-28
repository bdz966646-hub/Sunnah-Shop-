import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { BANNERS } from '../../data/mockData';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HeroSlider: React.FC = () => {
  const { setCurrentView, setSelectedCategory } = useShop();
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((currentSlide + 1) % BANNERS.length);
  const prevSlide = () => setCurrentSlide((currentSlide - 1 + BANNERS.length) % BANNERS.length);

  const banner = BANNERS[currentSlide];

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white min-h-[460px] sm:min-h-[520px] flex items-center">
      
      {/* Background Image with Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={banner.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-full object-cover object-center opacity-40 filter brightness-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Gold Stars / Crescent Overlay */}
      <div className="absolute top-6 right-10 pointer-events-none opacity-20 hidden lg:block">
        <svg width="200" height="200" viewBox="0 0 100 100" fill="none">
          <path d="M50 10 C30 10, 15 25, 15 45 C15 65, 30 80, 50 80 C40 70, 35 55, 40 40 C45 25, 55 18, 50 10 Z" fill="#D4AF37" />
          <polygon points="65,20 68,28 76,28 70,33 72,41 65,36 58,41 60,33 54,28 62,28" fill="#D4AF37" />
        </svg>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10 w-full">
        <div className="max-w-2xl space-y-6">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={banner.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 bg-emerald-900/80 border border-emerald-500/50 text-amber-400 font-bold text-xs px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-lg">
                <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
                <span>{banner.tag}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight leading-tight text-white drop-shadow-md">
                {banner.title}
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
                {banner.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    setSelectedCategory('panjabi');
                    setCurrentView('shop');
                  }}
                  className="py-3.5 px-8 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm rounded-2xl shadow-xl shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                >
                  {banner.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setCurrentView('shop')}
                  className="py-3.5 px-6 bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-sm rounded-2xl border border-slate-700 backdrop-blur-md transition-all hover:border-emerald-500"
                >
                  View All Products
                </button>
              </div>

              <div className="pt-4 flex items-center gap-6 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  100% Authentic Guaranteed
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Non-Alcoholic & Pure
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      {/* Slide Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-900/60 hover:bg-emerald-700 text-white border border-slate-700 backdrop-blur-md transition-all hidden sm:flex"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-900/60 hover:bg-emerald-700 text-white border border-slate-700 backdrop-blur-md transition-all hidden sm:flex"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {BANNERS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all ${
              currentSlide === idx ? 'w-8 bg-amber-400' : 'w-2.5 bg-slate-600 hover:bg-slate-400'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
};

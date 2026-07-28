import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ArrowRight, Sparkles } from 'lucide-react';

export const IslamicCollections: React.FC = () => {
  const { setSelectedCategory, setCurrentView } = useShop();

  const collections = [
    {
      title: 'Royal Oud & Pure Non-Alcoholic Attars',
      subtitle: 'Concentrated fragrances from Taif, Cambodia & Madinah',
      category: 'attar',
      image: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=800&auto=format&fit=crop',
      accent: 'from-amber-600/90 to-emerald-950/90'
    },
    {
      title: 'Orthopedic Turkish Prayer Mats & Tasbih',
      subtitle: 'Memory foam Sajadahs & hand-carved Sandalwood Tasbihs',
      category: 'prayer-mats',
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
      accent: 'from-emerald-800/90 to-slate-950/90'
    },
    {
      title: 'Emirates & Saudi Designer Jubbas',
      subtitle: 'Cool Japanese poly-spun thobes for daily & special prayers',
      category: 'jubba',
      image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=800&auto=format&fit=crop',
      accent: 'from-slate-900/90 to-emerald-900/90'
    },
    {
      title: 'Organic Madinah Dates & Sunnah Foods',
      subtitle: 'Directly harvested Ajwa, Medjool & Ambera dates in gold boxes',
      category: 'dates',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
      accent: 'from-amber-700/90 to-slate-950/90'
    }
  ];

  return (
    <section className="py-12 bg-slate-950 text-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2 bg-emerald-900/60 px-3 py-1 rounded-full border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
            Special Islamic Editions
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-serif tracking-tight text-white">
            Signature Collections
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Elevate your daily Sunnah lifestyle with our carefully curated luxury ensembles.
          </p>
        </div>

        {/* Collection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedCategory(item.category as any);
                setCurrentView('shop');
              }}
              className="group relative h-64 sm:h-72 rounded-3xl overflow-hidden border border-emerald-900/50 cursor-pointer shadow-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${item.accent} backdrop-blur-[1px]`} />

              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest bg-slate-950/80 px-3 py-1 rounded-full border border-amber-500/30">
                    Featured Collection
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-white mt-3 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-200 mt-1 max-w-md">
                    {item.subtitle}
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 group-hover:text-white transition-colors">
                    Explore Collection
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

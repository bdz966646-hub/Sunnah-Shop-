import React from 'react';
import { Instagram, Heart } from 'lucide-react';

export const InstagramGallery: React.FC = () => {
  const posts = [
    {
      img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop',
      likes: '1.2k',
      tag: '#RoyalPanjabi'
    },
    {
      img: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=600&auto=format&fit=crop',
      likes: '2.4k',
      tag: '#OudRoyale'
    },
    {
      img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop',
      likes: '980',
      tag: '#TurkishSajadah'
    },
    {
      img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop',
      likes: '1.8k',
      tag: '#ModestHijab'
    },
    {
      img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop',
      likes: '3.1k',
      tag: '#MadinahAjwa'
    }
  ];

  return (
    <section className="py-12 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1">
            <Instagram className="w-4 h-4" />
            <span>#SunnahShopLifestyle</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif tracking-tight">
            Follow Us On Instagram
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tag @SunnahShop.bd on Instagram to get featured on our official gallery!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {posts.map((post, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs"
            >
              <img
                src={post.img}
                alt={post.tag}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-2 text-center">
                <Instagram className="w-6 h-6 text-amber-400 mb-1" />
                <span className="text-xs font-bold">{post.tag}</span>
                <span className="text-[10px] text-slate-300 flex items-center gap-1 mt-1">
                  <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                  {post.likes}
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

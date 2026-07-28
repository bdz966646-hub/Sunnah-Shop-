import React from 'react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { Star, Eye, Heart, ShoppingBag, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, setCurrentView, formatPrice } = useShop();

  const inWishlist = isInWishlist(product.id);
  const discountPercent = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100) 
    : 0;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between relative"
    >
      
      {/* Top Image & Floating Badges */}
      <div className="relative aspect-4/3 sm:aspect-square overflow-hidden bg-slate-100 dark:bg-slate-950">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
        />

        {/* Discount Tag */}
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md z-10">
            -{discountPercent}% OFF
          </span>
        )}

        {/* Flash Sale Tag */}
        {product.isFlashSale && (
          <span className="absolute top-3 right-3 bg-emerald-800/90 text-amber-300 font-bold text-[10px] px-2 py-0.5 rounded-md border border-amber-400/40 shadow-xs z-10">
            ⚡ FLASH
          </span>
        )}

        {/* Quick Hover Actions overlay */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
          
          <button
            onClick={() => setQuickViewProduct(product)}
            className="p-3 bg-white text-slate-900 rounded-full shadow-lg hover:bg-emerald-600 hover:text-white transition-all transform scale-90 group-hover:scale-100"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={() => toggleWishlist(product)}
            className={`p-3 rounded-full shadow-lg transition-all transform scale-90 group-hover:scale-100 ${
              inWishlist ? 'bg-rose-500 text-white' : 'bg-white text-slate-900 hover:bg-rose-500 hover:text-white'
            }`}
            title="Wishlist"
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-white' : ''}`} />
          </button>

        </div>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              {product.categoryName}
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <h3 
            onClick={() => setCurrentView('product-detail', product.id)}
            className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 cursor-pointer line-clamp-2 leading-snug transition-colors"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-700'}`} 
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{product.rating}</span>
            <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400">
                {formatPrice(product.discountPrice || product.price)}
              </span>
              {product.discountPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="py-2 px-3 bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all"
            title="Add to Cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Add</span>
          </button>

        </div>

      </div>

    </motion.div>
  );
};

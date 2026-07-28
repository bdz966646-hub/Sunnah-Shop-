import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/mockData';
import { CategoryId } from '../../types';
import { Filter, Star, RefreshCw, X } from 'lucide-react';

interface FilterSidebarProps {
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  minRating: number;
  setMinRating: (r: number) => void;
  inStockOnly: boolean;
  setInStockOnly: (b: boolean) => void;
  onReset: () => void;
  onCloseMobile?: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  inStockOnly,
  setInStockOnly,
  onReset,
  onCloseMobile
}) => {
  const { selectedCategory, setSelectedCategory, formatPrice } = useShop();

  return (
    <aside className="w-full space-y-6 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
          <Filter className="w-4 h-4 text-emerald-600" />
          <span>Filter Catalog</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="text-[11px] text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <RefreshCw className="w-3 h-3" />
            Reset
          </button>

          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="md:hidden p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2.5">
          Categories
        </h4>
        <div className="space-y-1 max-h-52 overflow-y-auto pr-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-emerald-700 text-white font-bold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>All Categories</span>
          </button>

          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <span className="text-[10px] opacity-80 bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded ml-2 shrink-0">
                {cat.itemCount}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Price Limit
          </h4>
          <span className="text-emerald-700 dark:text-emerald-400 font-bold">
            Up to {formatPrice(priceRange[1])}
          </span>
        </div>

        <input
          type="range"
          min={300}
          max={6000}
          step={100}
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-emerald-600 cursor-pointer"
        />

        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>{formatPrice(300)}</span>
          <span>{formatPrice(6000)}</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
          Minimum Rating
        </h4>
        <div className="space-y-1">
          {[5, 4, 3].map(rating => (
            <button
              key={rating}
              onClick={() => setMinRating(minRating === rating ? 0 : rating)}
              className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center gap-2 font-medium transition-colors ${
                minRating === rating
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-400/50'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i < rating ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-700'}`}
                  />
                ))}
              </div>
              <span>{rating}.0 & Above</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stock Availability Toggle */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-200 font-medium">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded accent-emerald-600 w-4 h-4 cursor-pointer"
          />
          <span>In Stock Items Only</span>
        </label>
      </div>

    </aside>
  );
};

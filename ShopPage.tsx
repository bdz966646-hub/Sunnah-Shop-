import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';
import { FilterSidebar } from './FilterSidebar';
import { CATEGORIES } from '../../data/mockData';
import { 
  SlidersHorizontal, 
  Grid, 
  List, 
  Search, 
  X, 
  Sparkles,
  ShoppingBag
} from 'lucide-react';

export const ShopPage: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery,
    setCurrentView,
    formatPrice
  } = useShop();

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 6000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'price-low' | 'price-high' | 'rating'>('latest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Filter products
  let filtered = products.filter(p => {
    // Category
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchCat = p.categoryName.toLowerCase().includes(q);
      const matchTag = p.tags.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchCat && !matchTag) return false;
    }
    // Price
    const currentPrice = p.discountPrice || p.price;
    if (currentPrice > priceRange[1]) return false;
    // Rating
    if (minRating > 0 && p.rating < minRating) return false;
    // In Stock
    if (inStockOnly && p.stock <= 0) return false;

    return true;
  });

  // Sorting
  filtered.sort((a, b) => {
    const priceA = a.discountPrice || a.price;
    const priceB = b.discountPrice || b.price;
    if (sortBy === 'price-low') return priceA - priceB;
    if (sortBy === 'price-high') return priceB - priceA;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
    return b.id.localeCompare(a.id); // default latest
  });

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange([0, 6000]);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('latest');
  };

  const activeCategoryObj = CATEGORIES.find(c => c.id === selectedCategory);

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Banner Breadcrumb Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-amber-500/30">
                Sunnah Shop Catalog
              </span>
              <h1 className="text-2xl sm:text-4xl font-black font-serif text-white mt-2">
                {activeCategoryObj ? activeCategoryObj.name : 'All Products'}
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                {activeCategoryObj ? activeCategoryObj.description : 'Browse our complete international range of authentic Panjabi, Jubba, Attar, Prayer Mats, and Islamic lifestyle products.'}
              </p>
            </div>

            <div className="text-right">
              <span className="text-2xl font-black text-amber-400 font-serif">
                {filtered.length}
              </span>
              <p className="text-[11px] text-emerald-200 uppercase font-medium">Products Available</p>
            </div>
          </div>
        </div>

        {/* Toolbar Bar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="md:hidden py-2 px-3 bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter
            </button>

            {/* Active Tag Chips */}
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 rounded-lg font-semibold">
                Category: {selectedCategory}
                <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setSelectedCategory('all')} />
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-2.5 py-1 rounded-lg font-semibold">
                Search: "{searchQuery}"
                <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setSearchQuery('')} />
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            
            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-medium hidden sm:inline">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
              >
                <option value="latest">Latest Arrivals</option>
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* View Grid/List toggle */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 shadow-xs' : 'text-slate-400'}`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 shadow-xs' : 'text-slate-400'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Desktop Filter Sidebar */}
          <div className="hidden md:block md:col-span-1">
            <FilterSidebar
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              minRating={minRating}
              setMinRating={setMinRating}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              onReset={handleResetFilters}
            />
          </div>

          {/* Mobile Drawer Filter */}
          {isMobileFilterOpen && (
            <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
              <div className="max-w-md mx-auto">
                <FilterSidebar
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  inStockOnly={inStockOnly}
                  setInStockOnly={setInStockOnly}
                  onReset={handleResetFilters}
                  onCloseMobile={() => setIsMobileFilterOpen(false)}
                />
              </div>
            </div>
          )}

          {/* Product Grid / List */}
          <div className="md:col-span-3">
            {filtered.length > 0 ? (
              <div className={
                viewMode === 'grid'
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
              }>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center max-w-md mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Matching Products Found</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                  Try clearing your filters or searching for something else like Panjabi, Attar, or Sajadah.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 py-2.5 px-6 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

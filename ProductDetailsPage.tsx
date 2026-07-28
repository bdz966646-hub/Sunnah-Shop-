import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../shop/ProductCard';
import { CUSTOMER_REVIEWS } from '../../data/mockData';
import { Review } from '../../types';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Share2, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Check, 
  Sparkles,
  MessageSquarePlus,
  X
} from 'lucide-react';

export const ProductDetailsPage: React.FC<{ productId: string }> = ({ productId }) => {
  const { products, addToCart, toggleWishlist, isInWishlist, setCurrentView, formatPrice, showToast } = useShop();

  const product = products.find(p => p.id === productId) || products[0];

  const [activeImage, setActiveImage] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);

  // New Review Form state
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [reviewsList, setReviewsList] = useState<Review[]>(CUSTOMER_REVIEWS);

  const currentSize = selectedSize || (product.sizes && product.sizes[0]) || '';
  const currentColor = selectedColor || (product.colors && product.colors[0]?.name) || '';
  const inWishlist = isInWishlist(product.id);

  const discountPercent = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100) 
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, currentSize, currentColor);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newRev: Review = {
      id: 'rev-' + Date.now(),
      productId: product.id,
      userName: 'Valued Customer',
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true
    };

    setReviewsList(prev => [newRev, ...prev]);
    setNewComment('');
    showToast('Review Submitted!', 'JazakAllah Khair for sharing your honest product review.');
  };

  const relatedProducts = products
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Product Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-10 mb-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Left Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {discountPercent > 0 && (
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs uppercase px-3.5 py-1.5 rounded-lg shadow-lg">
                    -{discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto p-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        activeImage === idx ? 'border-emerald-600 shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Product Details */}
            <div className="flex flex-col justify-between">
              
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-md">
                    {product.categoryName}
                  </span>
                  <span className="text-xs text-slate-400">
                    SKU: {product.sku}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3 font-serif leading-tight">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{product.rating}</span>
                  <span className="text-xs text-slate-500">({product.reviewCount} customer reviews)</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-4 mt-5 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-3xl sm:text-4xl font-black text-emerald-700 dark:text-emerald-400 font-sans">
                    {formatPrice(product.discountPrice || product.price)}
                  </span>
                  {product.discountPrice && (
                    <span className="text-xl text-slate-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>

                {/* Size Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-6">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Select Size: <span className="text-emerald-600">{currentSize}</span>
                    </label>
                    <div className="flex flex-wrap gap-2.5 mt-2">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                            currentSize === size
                              ? 'bg-emerald-700 text-white border-emerald-700 shadow-md scale-105'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Selection */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-6">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Select Color: <span className="text-emerald-600">{currentColor}</span>
                    </label>
                    <div className="flex items-center gap-3 mt-2">
                      {product.colors.map(col => (
                        <button
                          key={col.name}
                          onClick={() => setSelectedColor(col.name)}
                          className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                            currentColor === col.name ? 'border-amber-400 scale-110 shadow-md' : 'border-slate-300'
                          }`}
                          style={{ backgroundColor: col.hex }}
                          title={col.name}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity & Stock */}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                    >
                      -
                    </button>
                    <span className="px-5 text-sm font-bold text-slate-900 dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                    >
                      +
                    </button>
                  </div>

                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                    ✓ In Stock ({product.stock} units)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-4 px-6 bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-98 text-sm"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Shopping Bag
                  </button>

                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-center ${
                      inWishlist
                        ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-600'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-400'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-600' : ''}`} />
                  </button>

                  <button
                    onClick={() => setIsShareModalOpen(true)}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-all"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Delivery Guarantees */}
                <div className="grid grid-cols-3 gap-2 pt-4 text-[11px] text-slate-500 border-t border-slate-100 dark:border-slate-800 text-center">
                  <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <Truck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                    <span>24h Dhaka Delivery</span>
                  </div>
                  <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <ShieldCheck className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                    <span>100% Halal Guarantee</span>
                  </div>
                  <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <RotateCcw className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                    <span>7-Day Easy Exchange</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Description & Reviews Tabs */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
            <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 text-sm font-bold">
              <button
                onClick={() => setActiveTab('desc')}
                className={`pb-3 transition-colors border-b-2 ${
                  activeTab === 'desc' ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400' : 'border-transparent text-slate-400'
                }`}
              >
                Product Story & Details
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 transition-colors border-b-2 ${
                  activeTab === 'specs' ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400' : 'border-transparent text-slate-400'
                }`}
              >
                Highlights & Specifications
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 transition-colors border-b-2 ${
                  activeTab === 'reviews' ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400' : 'border-transparent text-slate-400'
                }`}
              >
                Customer Reviews ({reviewsList.length})
              </button>
            </div>

            <div className="py-6">
              {activeTab === 'desc' && (
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
                  <p>{product.description}</p>
                </div>
              )}

              {activeTab === 'specs' && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {/* Review Form */}
                  <form onSubmit={handleAddReview} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                      <MessageSquarePlus className="w-4 h-4 text-emerald-600" />
                      Write a Customer Review
                    </h4>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Rating:</span>
                      <div className="flex text-amber-400 cursor-pointer">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            onClick={() => setNewRating(star)}
                            className={`w-5 h-5 ${star <= newRating ? 'fill-amber-400' : 'text-slate-300'}`}
                          />
                        ))}
                      </div>
                    </div>

                    <textarea
                      rows={3}
                      placeholder="Share your experience with this item..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full p-3 bg-white dark:bg-slate-900 text-xs border border-slate-300 dark:border-slate-700 rounded-xl outline-none"
                    />

                    <button
                      type="submit"
                      className="py-2 px-5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md"
                    >
                      Submit Review
                    </button>
                  </form>

                  {/* Reviews List */}
                  <div className="space-y-3">
                    {reviewsList.map(rev => (
                      <div key={rev.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-xs text-slate-900 dark:text-white">{rev.userName}</span>
                          <span className="text-[10px] text-slate-400">{rev.date}</span>
                        </div>
                        <div className="flex text-amber-400 mb-2">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-black font-serif text-slate-900 dark:text-white mb-6">
              You May Also Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl max-w-sm w-full border border-slate-200 dark:border-slate-800 text-center relative">
            <button
              onClick={() => setIsShareModalOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">Share Product</h3>
            <p className="text-xs text-slate-500 mb-4">{product.name}</p>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                showToast('Link Copied!', 'Product link copied to your clipboard.');
                setIsShareModalOpen(false);
              }}
              className="w-full py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Copy Product Link
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

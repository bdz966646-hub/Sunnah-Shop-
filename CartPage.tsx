import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Check, 
  X, 
  ShieldCheck, 
  Truck, 
  ArrowLeft 
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    getCartTotal, 
    formatPrice, 
    applyCoupon, 
    removeCoupon, 
    activeCoupon, 
    setCurrentView 
  } = useShop();

  const [couponCode, setCouponCode] = useState<string>('');
  const [couponError, setCouponError] = useState<string>('');

  const totals = getCartTotal();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const res = applyCoupon(couponCode);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponCode('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-16 bg-slate-50 dark:bg-slate-950/60 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center max-w-md w-full shadow-xl">
          <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">Your Shopping Bag is Empty</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Discover our luxury Panjabi, Jubba, Attar, and Prayer Mat collections to add items to your cart.
          </p>
          <button
            onClick={() => setCurrentView('shop')}
            className="mt-6 py-3 px-8 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-lg inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white">
              Shopping Cart & Summary
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Review your items and enter coupon code before proceeding to checkout.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('shop')}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Cart Items Table */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-6">
              
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {cart.map((item, idx) => {
                  const unitPrice = item.product.discountPrice || item.product.price;
                  return (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      
                      <div className="flex items-center gap-4">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-2xl border border-slate-200 dark:border-slate-700 shrink-0"
                          referrerPolicy="no-referrer"
                        />

                        <div>
                          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                            {item.product.categoryName}
                          </span>
                          <h3 
                            onClick={() => setCurrentView('product-detail', item.product.id)}
                            className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-700 cursor-pointer line-clamp-1"
                          >
                            {item.product.name}
                          </h3>

                          <div className="text-xs text-slate-500 mt-1 space-x-3">
                            {item.selectedSize && <span>Size: <strong className="text-slate-800 dark:text-slate-200">{item.selectedSize}</strong></span>}
                            {item.selectedColor && <span>Color: <strong className="text-slate-800 dark:text-slate-200">{item.selectedColor}</strong></span>}
                          </div>

                          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1 inline-block">
                            {formatPrice(unitPrice)} each
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                        
                        <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800 text-xs">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                            className="px-3 py-1 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                          >
                            -
                          </button>
                          <span className="px-3 font-bold text-slate-900 dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                            className="px-3 py-1 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-base font-black text-slate-900 dark:text-white font-sans min-w-20 text-right">
                          {formatPrice(unitPrice * item.quantity)}
                        </span>

                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                          className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>

                    </div>
                  );
                })}
              </div>

            </div>

            {/* Shipping Policy Notice */}
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/50 rounded-2xl border border-emerald-500/30 flex items-center gap-3 text-xs text-emerald-900 dark:text-emerald-200">
              <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                {totals.subtotal >= 3000 ? (
                  <strong className="text-emerald-700 dark:text-emerald-400 font-bold">🎉 Subtotal is over ৳3,000! You qualified for FREE Standard BD Delivery!</strong>
                ) : (
                  <span>Add <strong>{formatPrice(3000 - totals.subtotal)}</strong> more to unlock <strong>FREE Delivery</strong> across Bangladesh.</span>
                )}
              </span>
            </div>
          </div>

          {/* Right: Order Summary & Coupon Box */}
          <div className="space-y-6">
            
            {/* Coupon Code Input */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-amber-500" />
                Have a Coupon Code?
              </h3>

              {activeCoupon ? (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/60 border border-amber-400/50 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1">
                      <Check className="w-4 h-4 text-emerald-600" />
                      {activeCoupon.code} Applied ({activeCoupon.discountPercentage}% OFF)
                    </span>
                    <p className="text-[10px] text-amber-800/80 dark:text-amber-400/80 mt-0.5">{activeCoupon.description}</p>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="p-1 text-slate-400 hover:text-rose-500"
                    title="Remove coupon"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. SUNNAH10, EID2026"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 p-2.5 bg-slate-100 dark:bg-slate-800 text-xs font-mono font-bold uppercase rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                    />
                    <button
                      type="submit"
                      className="py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md"
                    >
                      Apply
                    </button>
                  </div>

                  {couponError && (
                    <p className="text-[11px] text-rose-500 font-semibold">{couponError}</p>
                  )}

                  <div className="pt-2 text-[11px] text-slate-400">
                    <p>Try: <code className="text-amber-600 dark:text-amber-400 font-bold">SUNNAH10</code> (10% OFF) or <code className="text-amber-600 dark:text-amber-400 font-bold">EID2026</code> (15% OFF)</p>
                  </div>
                </form>
              )}
            </div>

            {/* Total Summary */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white font-serif border-b border-slate-100 dark:border-slate-800 pb-3">
                Order Summary
              </h3>

              <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900 dark:text-white">{formatPrice(totals.subtotal)}</span>
                </div>

                {totals.discount > 0 && (
                  <div className="flex justify-between text-amber-600 dark:text-amber-400 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-{formatPrice(totals.discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Delivery Fee</span>
                  <span>{totals.shippingFee === 0 ? 'FREE' : formatPrice(totals.shippingFee)}</span>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between text-base font-black text-slate-900 dark:text-white">
                  <span>Grand Total</span>
                  <span className="text-emerald-700 dark:text-emerald-400">{formatPrice(totals.total)}</span>
                </div>
              </div>

              <button
                onClick={() => setCurrentView('checkout')}
                className="w-full py-4 px-6 bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-sm rounded-2xl shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1.5 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>SSLCommerz & bKash Encrypted Checkout</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

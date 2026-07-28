import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { PaymentMethod, Order } from '../../types';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Wallet, 
  MapPin, 
  CheckCircle2, 
  Lock, 
  ArrowLeft, 
  Smartphone,
  Building2,
  Sparkles
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cart, getCartTotal, formatPrice, clearCart, activeCoupon, setCurrentView } = useShop();
  const { user, addOrder } = useAuth();

  const totals = getCartTotal();

  // Form State
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [addressLine, setAddressLine] = useState('House 42, Road 11, Block D, Banani');
  const [city, setCity] = useState('Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [postalCode, setPostalCode] = useState('1213');

  // Shipping selection
  const [deliveryArea, setDeliveryArea] = useState<'inside_dhaka' | 'outside_dhaka' | 'express'>('inside_dhaka');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash');
  const [transactionId, setTransactionId] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost = deliveryArea === 'inside_dhaka' ? 60 : deliveryArea === 'outside_dhaka' ? 120 : 200;
  const grandTotal = totals.subtotal - totals.discount + shippingCost;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !addressLine) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const orderNum = 'SNS-2026-' + Math.floor(1000 + Math.random() * 9000);
      const newOrder: Order = {
        id: 'ord-' + Date.now(),
        orderNumber: orderNum,
        userId: user?.id || 'guest-1',
        items: cart.map(i => ({
          productId: i.product.id,
          productName: i.product.name,
          image: i.product.images[0],
          price: i.product.discountPrice || i.product.price,
          quantity: i.quantity,
          selectedSize: i.selectedSize,
          selectedColor: i.selectedColor
        })),
        shippingAddress: {
          id: 'addr-' + Date.now(),
          fullName,
          phone,
          email,
          addressLine,
          city,
          district,
          postalCode,
          type: 'home'
        },
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'unpaid' : 'pending_verification',
        transactionId: transactionId || (paymentMethod !== 'cod' ? 'TXN' + Math.floor(100000 + Math.random() * 900000) : undefined),
        subtotal: totals.subtotal,
        shippingFee: shippingCost,
        discountAmount: totals.discount,
        couponCode: activeCoupon?.code,
        total: grandTotal,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        estimatedDelivery: deliveryArea === 'express' ? 'Tomorrow' : 'Within 2-3 Business Days',
        trackingSteps: [
          { status: 'pending', title: 'Order Placed', description: 'Order submitted and awaiting dispatch.', completed: true, date: 'Just now' },
          { status: 'processing', title: 'Quality Verification', description: 'Item being inspected and packed.', completed: false },
          { status: 'shipped', title: 'Out with Courier', description: 'Handed over to delivery agent.', completed: false },
          { status: 'delivered', title: 'Delivered', description: 'Package handed to recipient.', completed: false }
        ]
      };

      addOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
      setCurrentView('order-confirmation', undefined, newOrder.id);
    }, 1200);
  };

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">
              Checkout & Payment
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-1">
              Complete Your Order
            </h1>
          </div>

          <button
            onClick={() => setCurrentView('cart')}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shopping Bag
          </button>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Form: Shipping Address & Delivery Options */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Step 1: Delivery Address */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <MapPin className="w-5 h-5 text-emerald-600" />
                1. Shipping Address & Recipient
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number (Required for Courier) *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Street Address / House / Road / Area *</label>
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">City / Division *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">District *</label>
                  <input
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Speed & Cost */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Truck className="w-5 h-5 text-emerald-600" />
                2. Select Delivery Zone
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                
                <label className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  deliveryArea === 'inside_dhaka' ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40 shadow-xs' : 'border-slate-200 dark:border-slate-800'
                }`}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryArea === 'inside_dhaka'}
                    onChange={() => setDeliveryArea('inside_dhaka')}
                    className="sr-only"
                  />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Inside Dhaka</span>
                    <span className="text-[11px] text-slate-500">Delivered in 24-48 Hours</span>
                  </div>
                  <span className="font-black text-emerald-700 dark:text-emerald-400 mt-3 text-sm">{formatPrice(60)}</span>
                </label>

                <label className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  deliveryArea === 'outside_dhaka' ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40 shadow-xs' : 'border-slate-200 dark:border-slate-800'
                }`}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryArea === 'outside_dhaka'}
                    onChange={() => setDeliveryArea('outside_dhaka')}
                    className="sr-only"
                  />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Outside Dhaka (District)</span>
                    <span className="text-[11px] text-slate-500">Courier 2-3 Days</span>
                  </div>
                  <span className="font-black text-emerald-700 dark:text-emerald-400 mt-3 text-sm">{formatPrice(120)}</span>
                </label>

                <label className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  deliveryArea === 'express' ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40 shadow-xs' : 'border-slate-200 dark:border-slate-800'
                }`}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryArea === 'express'}
                    onChange={() => setDeliveryArea('express')}
                    className="sr-only"
                  />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                      Express Same-Day ⚡
                    </span>
                    <span className="text-[11px] text-slate-500">Dhaka Priority Rider</span>
                  </div>
                  <span className="font-black text-emerald-700 dark:text-emerald-400 mt-3 text-sm">{formatPrice(200)}</span>
                </label>

              </div>
            </div>

            {/* Step 3: Payment Method Selection */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                3. Choose Payment Method
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                
                {/* Cash On Delivery */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    paymentMethod === 'cod' ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Wallet className="w-5 h-5 text-emerald-600 mb-1" />
                  <span className="font-bold text-slate-900 dark:text-white block">Cash On Delivery</span>
                  <span className="text-[10px] text-slate-400">Pay when order arrives</span>
                </button>

                {/* bKash */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bkash')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    paymentMethod === 'bkash' ? 'border-pink-600 bg-pink-50/50 dark:bg-pink-950/40' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-pink-600 mb-1" />
                  <span className="font-bold text-slate-900 dark:text-white block">bKash Mobile</span>
                  <span className="text-[10px] text-slate-400">Instant 01712345678</span>
                </button>

                {/* Nagad */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('nagad')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    paymentMethod === 'nagad' ? 'border-orange-600 bg-orange-50/50 dark:bg-orange-950/40' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-orange-600 mb-1" />
                  <span className="font-bold text-slate-900 dark:text-white block">Nagad Wallet</span>
                  <span className="text-[10px] text-slate-400">Merchant 01812345678</span>
                </button>

                {/* Rocket */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('rocket')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    paymentMethod === 'rocket' ? 'border-purple-600 bg-purple-50/50 dark:bg-purple-950/40' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-purple-600 mb-1" />
                  <span className="font-bold text-slate-900 dark:text-white block">Rocket</span>
                  <span className="text-[10px] text-slate-400">DBBL Mobile Banking</span>
                </button>

                {/* SSLCommerz */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('sslcommerz')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    paymentMethod === 'sslcommerz' ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-blue-600 mb-1" />
                  <span className="font-bold text-slate-900 dark:text-white block">SSLCommerz</span>
                  <span className="text-[10px] text-slate-400">Visa / Mastercard / Amex</span>
                </button>

                {/* Stripe */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    paymentMethod === 'stripe' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-indigo-600 mb-1" />
                  <span className="font-bold text-slate-900 dark:text-white block">International Stripe</span>
                  <span className="text-[10px] text-slate-400">Global Credit Cards</span>
                </button>

              </div>

              {/* MFS Instructions Box if bKash / Nagad / Rocket selected */}
              {['bkash', 'nagad', 'rocket'].includes(paymentMethod) && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                  <p className="font-bold text-slate-900 dark:text-white uppercase flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    {paymentMethod.toUpperCase()} Payment Instructions:
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300">
                    <li>Send Money / Payment of <strong className="text-emerald-600 dark:text-emerald-400">{formatPrice(grandTotal)}</strong> to Merchant No: <code className="font-mono bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded font-bold">01712-345678</code></li>
                    <li>Enter your Order Reference number as reference.</li>
                    <li>Copy and paste the Transaction ID below:</li>
                  </ol>
                  <input
                    type="text"
                    placeholder="e.g. BK90218X812"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-700 font-mono font-bold text-xs uppercase"
                  />
                </div>
              )}

            </div>

          </div>

          {/* Right Summary & Confirm Order */}
          <div className="space-y-6">
            
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white font-serif border-b border-slate-100 dark:border-slate-800 pb-3">
                Final Order Summary
              </h3>

              {/* Items List mini */}
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs">
                    <img
                      src={item.product.images[0]}
                      alt=""
                      className="w-10 h-10 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{item.product.name}</p>
                      <span className="text-[11px] text-slate-400">Qty: {item.quantity}</span>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-xs pt-3 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="font-bold text-slate-900 dark:text-white">{formatPrice(totals.subtotal)}</span>
                </div>

                {totals.discount > 0 && (
                  <div className="flex justify-between text-amber-600 font-semibold">
                    <span>Discount Coupon</span>
                    <span>-{formatPrice(totals.discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-slate-900 dark:text-white">{formatPrice(shippingCost)}</span>
                </div>

                <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-3 border-t border-slate-200 dark:border-slate-800">
                  <span>Total Amount</span>
                  <span className="text-emerald-700 dark:text-emerald-400">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98"
              >
                {isSubmitting ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 fill-slate-950 text-amber-400" />
                    Place Order ({formatPrice(grandTotal)})
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-400 flex items-center justify-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                256-Bit SSL Secured Transaction
              </p>
            </div>

          </div>

        </form>

      </div>
    </div>
  );
};

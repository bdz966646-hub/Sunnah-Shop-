import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import { 
  CheckCircle2, 
  Printer, 
  Package, 
  Truck, 
  MapPin, 
  Calendar, 
  ShoppingBag, 
  ArrowRight,
  Sparkles,
  X
} from 'lucide-react';

export const OrderConfirmationPage: React.FC<{ orderId: string }> = ({ orderId }) => {
  const { orders } = useAuth();
  const { formatPrice, setCurrentView } = useShop();
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  const order = orders.find(o => o.id === orderId) || orders[0];

  if (!order) return null;

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Success Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-10 mb-8 text-center relative">
          
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-900/30">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
            JazakAllah Khair! Order Confirmed
          </span>

          <h1 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-3">
            Thank You For Your Order
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
            Your order <strong className="text-slate-900 dark:text-white font-mono">{order.orderNumber}</strong> has been received. A SMS and email confirmation has been dispatched.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setIsInvoiceOpen(true)}
              className="py-2.5 px-5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 border border-slate-700"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              View & Print Invoice
            </button>

            <button
              onClick={() => setCurrentView('dashboard', undefined, 'orders')}
              className="py-2.5 px-5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
            >
              <Package className="w-4 h-4" />
              Track Order Status
            </button>
          </div>

        </div>

        {/* Live Order Status Timeline */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm mb-8">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <Truck className="w-4 h-4 text-emerald-600" />
            Live Delivery Timeline
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            {order.trackingSteps.map((step, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border flex flex-col justify-between ${
                  step.completed
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] font-bold">0{idx + 1}</span>
                    {step.completed && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">{step.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{step.description}</p>
                </div>
                {step.date && <span className="text-[10px] font-semibold text-emerald-600 mt-3">{step.date}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Order Details Receipt */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white font-serif">Order Summary</h3>
              <p className="text-xs text-slate-400">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold text-xs rounded-lg uppercase">
              {order.paymentStatus}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="w-12 h-12 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{item.productName}</h4>
                    <span className="text-slate-400 text-[11px]">Quantity: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-black text-slate-900 dark:text-white">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-amber-600 font-semibold">
                <span>Discount ({order.couponCode})</span>
                <span>-{formatPrice(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span>{formatPrice(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
              <span>Grand Total</span>
              <span className="text-emerald-700 dark:text-emerald-400">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setCurrentView('shop')}
            className="py-3 px-8 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md inline-flex items-center gap-2"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Printable Invoice Modal */}
      {isInvoiceOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white text-slate-900 p-8 rounded-3xl max-w-2xl w-full shadow-2xl relative border my-8 print:m-0 print:p-0 print:shadow-none">
            
            <button
              onClick={() => setIsInvoiceOpen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 print:hidden"
            >
              <X className="w-5 h-5 text-slate-700" />
            </button>

            {/* Printable Content */}
            <div className="space-y-6">
              
              <div className="flex justify-between items-start border-b pb-4">
                <div>
                  <h2 className="text-2xl font-black font-serif text-emerald-900">SUNNAH SHOP</h2>
                  <p className="text-[11px] text-slate-500">Premium Islamic Lifestyle Store</p>
                  <p className="text-[10px] text-slate-500">Banani 11, Dhaka-1213 | Hotline: +880 9612-345678</p>
                </div>

                <div className="text-right">
                  <span className="font-mono text-sm font-bold text-slate-900">INVOICE #{order.orderNumber}</span>
                  <p className="text-[10px] text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Billed To */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border">
                <div>
                  <p className="font-bold uppercase text-[10px] text-slate-400">Customer Details:</p>
                  <p className="font-bold text-slate-900">{order.shippingAddress.fullName}</p>
                  <p className="text-slate-600">{order.shippingAddress.phone}</p>
                  <p className="text-slate-600">{order.shippingAddress.email}</p>
                </div>
                <div>
                  <p className="font-bold uppercase text-[10px] text-slate-400">Delivery Address:</p>
                  <p className="text-slate-700">{order.shippingAddress.addressLine}</p>
                  <p className="text-slate-700">{order.shippingAddress.city}, {order.shippingAddress.district}</p>
                </div>
              </div>

              {/* Items Table */}
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-emerald-900 text-white font-bold">
                    <th className="p-2.5 rounded-l-lg">Item Description</th>
                    <th className="p-2.5">Qty</th>
                    <th className="p-2.5">Price</th>
                    <th className="p-2.5 rounded-r-lg text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-2.5 font-bold">{item.productName}</td>
                      <td className="p-2.5">{item.quantity}</td>
                      <td className="p-2.5">{formatPrice(item.price)}</td>
                      <td className="p-2.5 text-right font-bold">{formatPrice(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Invoice Totals */}
              <div className="text-xs space-y-1 text-right pt-2 border-t">
                <p>Subtotal: <strong>{formatPrice(order.subtotal)}</strong></p>
                {order.discountAmount > 0 && <p className="text-emerald-700">Discount: <strong>-{formatPrice(order.discountAmount)}</strong></p>}
                <p>Shipping: <strong>{formatPrice(order.shippingFee)}</strong></p>
                <p className="text-base font-black text-emerald-900 pt-1">Total Paid: {formatPrice(order.total)}</p>
              </div>

              <div className="pt-4 border-t text-[10px] text-center text-slate-400">
                <p>JazakAllah Khair for shopping with Sunnah Shop Bangladesh.</p>
              </div>

              <div className="text-center print:hidden">
                <button
                  onClick={() => window.print()}
                  className="py-2.5 px-6 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md inline-flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Print Official PDF Invoice
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

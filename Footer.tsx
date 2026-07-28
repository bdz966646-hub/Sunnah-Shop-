import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { MosqueSilhouette } from './IslamicPatternBg';
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Lock,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, setSelectedCategory, showToast } = useShop();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Subscribed!', 'JazakAllah Khair for subscribing to Sunnah Shop newsletter.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-emerald-950 text-slate-300 pt-12 pb-6 border-t border-emerald-800/40 relative overflow-hidden font-sans">
      
      {/* Decorative Mosque Silhouette */}
      <MosqueSilhouette className="mb-6 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Top Newsletter Bar */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-2xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-serif flex items-center gap-2">
              Join Our Sunnah Community
            </h3>
            <p className="text-xs text-emerald-200 mt-1 leading-relaxed">
              Subscribe to receive exclusive Ramadan deals, Eid collection previews, and Islamic lifestyle tips.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex items-center gap-2 max-w-md">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950/80 text-xs text-white placeholder-slate-400 rounded-xl border border-emerald-700/60 focus:border-amber-400 outline-none"
              />
            </div>
            <button
              type="submit"
              className="py-3 px-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md flex items-center gap-2 shrink-0 transition-all"
            >
              Subscribe
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-emerald-900">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center text-amber-400 font-serif font-extrabold text-xl border border-amber-500/30">
                S
              </div>
              <div>
                <h2 className="text-xl font-bold text-white font-serif tracking-tight">
                  Sunnah<span className="text-amber-400 ml-1">Shop</span>
                </h2>
                <p className="text-[10px] tracking-widest text-emerald-400 uppercase">Premium Islamic Lifestyle Store</p>
              </div>
            </div>

            <p className="text-xs text-emerald-200/80 leading-relaxed max-w-sm">
              Sunnah Shop is Bangladesh’s premier international Islamic lifestyle destination. We craft authentic, premium-quality Panjabi, Jubba, Non-Alcoholic Attar, Memory Foam Sajadah, Madinah Dates, and Modest Apparel with uncompromising elegance.
            </p>

            <div className="space-y-2 text-xs text-emerald-200">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                Level 4, Sunnah Plaza, Banani Road 11, Dhaka-1213
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                +880 9612-345678 (10 AM - 10 PM Everyday)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                support@sunnahshop.com
              </p>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2">
              Popular Categories
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200/90">
              {['Panjabi', 'Jubba', 'Attar & Oud', 'Prayer Mats', 'Madinah Dates', 'Hijab & Niqab', 'Tasbih'].map((cat, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') as any);
                      setCurrentView('shop');
                    }}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200/90">
              <li>
                <button onClick={() => setCurrentView('dashboard', undefined, 'orders')} className="hover:text-amber-400 transition-colors">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('faq')} className="hover:text-amber-400 transition-colors">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('contact')} className="hover:text-amber-400 transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="hover:text-amber-400 transition-colors">
                  About Our Brand
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('privacy')} className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('terms')} className="hover:text-amber-400 transition-colors">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Guarantees */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2">
              Our Promise
            </h4>
            <div className="space-y-3 text-xs text-emerald-200">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">100% Halal & Authentic</p>
                  <p className="text-[11px] text-emerald-300/80">Ethically sourced products adhering to Islamic principles.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Express Delivery BD</p>
                  <p className="text-[11px] text-emerald-300/80">Inside Dhaka in 24h, outside Dhaka 2-3 days.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <RotateCcw className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">7-Day Easy Return</p>
                  <p className="text-[11px] text-emerald-300/80">Hassle-free size replacement and defect claims.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Payment Logos & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-emerald-400">
          
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-emerald-300 mr-2">Secure Payments:</span>
            {/* Payment Method Badges */}
            {['Cash on Delivery', 'bKash', 'Nagad', 'Rocket', 'SSLCommerz', 'Stripe', 'Visa', 'Mastercard'].map((method, idx) => (
              <span key={idx} className="bg-emerald-900/90 text-emerald-200 border border-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-md">
                {method}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1 text-[11px] text-emerald-400">
            <span>© 2026 Sunnah Shop Ltd. All Rights Reserved. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline mx-0.5" />
            <span>in Bangladesh.</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

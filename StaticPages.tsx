import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../shop/ProductCard';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Heart, 
  HelpCircle, 
  ShieldCheck, 
  FileText, 
  Sparkles,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';

/* --- Wishlist View --- */
export const WishlistPage: React.FC = () => {
  const { wishlist, setCurrentView } = useShop();

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white">
              My Saved Wishlist ({wishlist.length})
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Items you have bookmarked for future purchases.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('shop')}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            Explore More Items
          </button>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center max-w-md mx-auto shadow-xl">
            <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your Wishlist is Empty</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Click the heart icon on any product to save it to your personal wishlist!
            </p>
            <button
              onClick={() => setCurrentView('shop')}
              className="mt-6 py-2.5 px-6 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Browse Shop Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* --- Contact Us Page --- */
export const ContactPage: React.FC = () => {
  const { showToast } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;
    showToast('Message Sent!', 'JazakAllah Khair! Our team will get back to you within 24 hours.');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest bg-emerald-950/20 px-3 py-1 rounded-full">
            We're Here To Help
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif text-slate-900 dark:text-white mt-2">
            Contact Sunnah Shop
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Have questions regarding Panjabi sizing, Oud attar recommendations, or wholesale bulk orders? Reach out to us anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Details Cards */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Customer Hotline</h4>
                <p className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-1">+880 9612-345678</p>
                <p className="text-[11px] text-slate-400">Available Daily 9:00 AM - 10:00 PM BD Time</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Official Email</h4>
                <p className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mt-1">support@sunnahshop.bd</p>
                <p className="text-[11px] text-slate-400">For order tracking, refunds & general queries</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Flagship Showroom</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Level 3, House 42, Road 11, Block D, Banani, Dhaka-1213, Bangladesh
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white font-serif mb-4">Send Us a Direct Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="py-3 px-8 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

/* --- About Us Page --- */
export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <div className="text-center">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest bg-emerald-950/20 px-3 py-1 rounded-full">
            Our Legacy & Values
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif text-slate-900 dark:text-white mt-3">
            About Sunnah Shop
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
            Sunnah Shop is Bangladesh's premier Islamic e-commerce ecosystem dedicated to reviving authentic Sunnah lifestyle aesthetics with uncompromising luxury craftsmanship.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white text-emerald-700 dark:text-emerald-400">
            Our Core Mission
          </h2>
          <p>
            Founded in Dhaka, Sunnah Shop was created to bridge the gap between contemporary luxury fashion and authentic Islamic traditions. Every item in our catalogue — from hand-embroidered raw silk Panjabi to 100% non-alcoholic Royal Oud Attar — is crafted with extreme devotion to quality, comfort, and Sunnah compliance.
          </p>

          <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white text-emerald-700 dark:text-emerald-400">
            Halal & Authentic Guarantee
          </h2>
          <p>
            We strictly source pure organic dates directly from Saudi Arabia, memory foam orthopaedic Sajadahs from Bursa Turkey, and non-alcoholic perfumes from Madinah and Taif. We operate under transparent business ethics with zero hidden fees.
          </p>
        </div>

      </div>
    </div>
  );
};

/* --- FAQ Page --- */
export const FAQPage: React.FC = () => {
  const faqs = [
    {
      q: 'How long does delivery take inside and outside Dhaka?',
      a: 'Deliveries inside Dhaka are completed within 24 to 48 hours. District deliveries outside Dhaka take 2 to 3 business days via Express Courier.'
    },
    {
      q: 'Are all Attar perfumes 100% non-alcoholic?',
      a: 'Yes, 100% guaranteed. All our Attars and Oud oils are concentrated non-alcoholic pure perfume extracts imported from Taif, Saudi Arabia, and Dubai.'
    },
    {
      q: 'What is your exchange and return policy?',
      a: 'We offer a hassle-free 7-Day exchange policy. If the size of your Panjabi or Jubba does not fit, simply contact our support hotline for a free size swap.'
    },
    {
      q: 'Do you offer Cash On Delivery (COD)?',
      a: 'Yes, Cash On Delivery is available across all 64 districts in Bangladesh.'
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black font-serif text-slate-900 dark:text-white">Frequently Asked Questions</h1>
          <p className="text-xs text-slate-500 mt-1">Got questions? Find answers right here.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                {faq.q}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* --- Terms & Privacy --- */
export const TermsPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-4">
        <h1 className="text-2xl font-black font-serif text-slate-900 dark:text-white">Terms & Conditions & Privacy Policy</h1>
        <p>By placing an order on Sunnah Shop Bangladesh, you agree to our fair transaction policies, genuine pricing, and encrypted data processing standards.</p>
        <p>All personal details including phone number and delivery addresses are kept strictly confidential and protected by 256-bit SSL encryption.</p>
      </div>
    </div>
  );
};

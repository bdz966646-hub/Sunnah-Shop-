import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import { 
  User, 
  Package, 
  MapPin, 
  Bell, 
  LogOut, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Truck,
  Edit2,
  Sparkles
} from 'lucide-react';

export const CustomerDashboard: React.FC<{ initialTab?: string }> = ({ initialTab = 'overview' }) => {
  const { user, role, addresses, orders, notifications, logout, addAddress, removeAddress, updateProfile, markNotificationRead } = useAuth();
  const { formatPrice, setCurrentView } = useShop();

  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // New Address Form
  const [newFullName, setNewFullName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newCity, setNewCity] = useState('Dhaka');
  const [newDistrict, setNewDistrict] = useState('Dhaka');
  const [isAddAddrOpen, setIsAddAddrOpen] = useState(false);

  // Edit Profile Form
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newAddress) return;
    addAddress({
      fullName: newFullName,
      phone: newPhone,
      email: user?.email || '',
      addressLine: newAddress,
      city: newCity,
      district: newDistrict,
      postalCode: '1200',
      type: 'home'
    });
    setNewFullName('');
    setNewPhone('');
    setNewAddress('');
    setIsAddAddrOpen(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileName, profilePhone, profileEmail);
  };

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-950/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* User Greeting Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-xl mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'}
              alt={user?.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400/50 shadow-md"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-2xl font-black font-serif text-white flex items-center gap-2">
                Assalamu Alaikum, {user?.name}
              </h1>
              <p className="text-xs text-emerald-200 mt-0.5">
                Member since {user?.createdAt} • {orders.length} Total Orders Placed
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              setCurrentView('home');
            }}
            className="py-2.5 px-5 bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-200 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Dashboard Tabs & Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Sidebar Nav */}
          <div className="md:col-span-1 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1 text-xs font-bold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 transition-colors ${
                activeTab === 'overview' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <User className="w-4 h-4" />
              Account Overview
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 transition-colors ${
                activeTab === 'orders' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Package className="w-4 h-4" />
              My Orders ({orders.length})
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 transition-colors ${
                activeTab === 'addresses' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Saved Addresses ({addresses.length})
            </button>

            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 transition-colors ${
                activeTab === 'notifications' ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bell className="w-4 h-4" />
              Notifications
              {notifications.some(n => !n.read) && (
                <span className="w-2 h-2 rounded-full bg-amber-400 ml-auto animate-ping" />
              )}
            </button>
          </div>

          {/* Main Tab Content */}
          <div className="md:col-span-3">
            
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <span className="text-xs text-slate-400 uppercase font-bold">Total Orders</span>
                    <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{orders.length}</p>
                  </div>
                  <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <span className="text-xs text-slate-400 uppercase font-bold">Total Spent</span>
                    <p className="text-2xl font-black text-emerald-700 dark:text-emerald-400 mt-1">
                      {formatPrice(orders.reduce((sum, o) => sum + o.total, 0))}
                    </p>
                  </div>
                  <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <span className="text-xs text-slate-400 uppercase font-bold">Saved Addresses</span>
                    <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{addresses.length}</p>
                  </div>
                </div>

                {/* Edit Profile */}
                <form onSubmit={handleSaveProfile} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                    Personal Profile Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Address</label>
                      <input
                        type="email"
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="py-2.5 px-6 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {/* Orders History */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {orders.map(ord => (
                  <div key={ord.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
                      <div>
                        <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">{ord.orderNumber}</span>
                        <p className="text-slate-400 text-[10px]">{new Date(ord.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 rounded-md font-bold uppercase text-[10px]">
                          {ord.status}
                        </span>
                        <button
                          onClick={() => setCurrentView('order-confirmation', undefined, ord.id)}
                          className="py-1 px-3 bg-emerald-700 text-white font-bold rounded-lg text-[11px]"
                        >
                          View Receipt
                        </button>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {ord.items.map((it, i) => (
                        <div key={i} className="py-2 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <img src={it.image} alt="" className="w-10 h-10 object-cover rounded-lg border" referrerPolicy="no-referrer" />
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">{it.productName}</p>
                              <span className="text-[10px] text-slate-400">Qty: {it.quantity}</span>
                            </div>
                          </div>
                          <span className="font-extrabold text-slate-900 dark:text-white">{formatPrice(it.price * it.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex justify-between items-center text-xs border-t border-slate-100 dark:border-slate-800">
                      <span className="text-slate-400">Total Paid:</span>
                      <span className="text-sm font-black text-emerald-700 dark:text-emerald-400">{formatPrice(ord.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Addresses */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">Saved Delivery Addresses</h3>
                  <button
                    onClick={() => setIsAddAddrOpen(true)}
                    className="py-2 px-4 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add Address
                  </button>
                </div>

                {isAddAddrOpen && (
                  <form onSubmit={handleAddAddress} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-3 text-xs">
                    <h4 className="font-bold text-slate-900 dark:text-white">New Delivery Location</h4>
                    <input
                      type="text"
                      placeholder="Recipient Full Name"
                      required
                      value={newFullName}
                      onChange={(e) => setNewFullName(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Phone Number"
                      required
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="House/Road/Street Address"
                      required
                      value={newAddress}
                      onChange={(e) => setNewAddress(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                    <button type="submit" className="py-2 px-5 bg-emerald-700 text-white font-bold rounded-xl">Save Location</button>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map(addr => (
                    <div key={addr.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm text-xs flex justify-between">
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block">{addr.fullName}</span>
                        <p className="text-slate-500 mt-1">{addr.addressLine}</p>
                        <p className="text-slate-500">{addr.city}, {addr.district}</p>
                        <p className="text-slate-400 mt-1">{addr.phone}</p>
                      </div>
                      <button
                        onClick={() => removeAddress(addr.id)}
                        className="p-1 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm divide-y divide-slate-100 dark:divide-slate-800">
                {notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationRead(notif.id)}
                    className={`py-4 first:pt-0 cursor-pointer flex items-start gap-3 ${
                      !notif.read ? 'bg-emerald-50/40 dark:bg-emerald-950/20 p-3 rounded-2xl' : ''
                    }`}
                  >
                    <Bell className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white">{notif.title}</h4>
                        <span className="text-[10px] text-slate-400">{notif.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{notif.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

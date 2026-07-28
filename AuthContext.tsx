import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Address, Order, NotificationItem, Role } from '../types';
import { INITIAL_ORDERS } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  role: Role;
  addresses: Address[];
  orders: Order[];
  notifications: NotificationItem[];
  isAuthenticated: boolean;
  login: (email: string, role?: Role) => boolean;
  register: (name: string, email: string, phone: string) => boolean;
  logout: () => void;
  switchRole: (newRole: Role) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  updateProfile: (name: string, phone: string, email: string) => void;
  addOrder: (order: Order) => void;
  markNotificationRead: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_USER: User = {
  id: 'user-c1',
  name: 'Md. Tanvir Hasan',
  email: 'tanvir@example.com',
  phone: '+8801712345678',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  createdAt: '2026-01-15'
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    fullName: 'Md. Tanvir Hasan',
    phone: '+8801712345678',
    email: 'tanvir@example.com',
    addressLine: 'House 42, Road 11, Block D, Banani',
    city: 'Dhaka',
    district: 'Dhaka',
    postalCode: '1213',
    isDefault: true,
    type: 'home'
  },
  {
    id: 'addr-2',
    fullName: 'Md. Tanvir Hasan (Office)',
    phone: '+8801812345678',
    email: 'tanvir@company.com',
    addressLine: 'Level 8, Crystal Tower, Gulshan 1',
    city: 'Dhaka',
    district: 'Dhaka',
    postalCode: '1212',
    isDefault: false,
    type: 'work'
  }
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Order SNS-2026-9081 Shipped',
    message: 'Your order has been handed over to Stedfast Courier for fast delivery.',
    type: 'order',
    read: false,
    timestamp: '2 hours ago'
  },
  {
    id: 'notif-2',
    title: 'Special Ramadan Coupon Released!',
    message: 'Use code RAMADAN500 for up to 20% discount on orders over ৳4,000.',
    type: 'promo',
    read: false,
    timestamp: '1 day ago'
  },
  {
    id: 'notif-3',
    title: 'Welcome to Sunnah Shop',
    message: 'Thank you for joining Sunnah Shop, Bangladesh\'s premier Islamic lifestyle store.',
    type: 'system',
    read: true,
    timestamp: '3 days ago'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sunnah_shop_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [role, setRole] = useState<Role>(() => {
    return user?.role || 'customer';
  });

  const [addresses, setAddresses] = useState<Address[]>(() => {
    const saved = localStorage.getItem('sunnah_shop_addresses');
    return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sunnah_shop_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('sunnah_shop_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('sunnah_shop_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('sunnah_shop_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_addresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sunnah_shop_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const login = (email: string, selectedRole: Role = 'customer') => {
    const newUser: User = {
      id: selectedRole === 'admin' ? 'user-admin' : 'user-c1',
      name: selectedRole === 'admin' ? 'Sunnah Admin' : (email.split('@')[0] || 'Valued Customer'),
      email,
      phone: '+8801700000000',
      role: selectedRole,
      avatar: selectedRole === 'admin' 
        ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setUser(newUser);
    setRole(selectedRole);
    return true;
  };

  const register = (name: string, email: string, phone: string) => {
    const newUser: User = {
      id: 'user-' + Date.now(),
      name,
      email,
      phone,
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setUser(newUser);
    setRole('customer');
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (newRole: Role) => {
    setRole(newRole);
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
    } else {
      login(newRole === 'admin' ? 'admin@sunnahshop.com' : 'tanvir@example.com', newRole);
    }
  };

  const addAddress = (addressData: Omit<Address, 'id'>) => {
    const newAddr: Address = {
      ...addressData,
      id: 'addr-' + Date.now()
    };
    setAddresses(prev => [newAddr, ...prev]);
  };

  const removeAddress = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  const updateProfile = (name: string, phone: string, email: string) => {
    if (user) {
      setUser({ ...user, name, phone, email });
    }
  };

  const addOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    // add notification
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `Order ${newOrder.orderNumber} Placed`,
      message: `Your order for ৳${newOrder.total} has been placed successfully.`,
      type: 'order',
      read: false,
      timestamp: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AuthContext.Provider value={{
      user,
      role,
      addresses,
      orders,
      notifications,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      switchRole,
      addAddress,
      removeAddress,
      updateProfile,
      addOrder,
      markNotificationRead
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

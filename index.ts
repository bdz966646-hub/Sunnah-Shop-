export type Role = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  avatar?: string;
  createdAt: string;
}

export type CategoryId = 
  | 'panjabi'
  | 'jubba'
  | 't-shirts'
  | 'shirts'
  | 'pants'
  | 'hoodies'
  | 'hijab'
  | 'niqab'
  | 'caps'
  | 'attar'
  | 'prayer-mats'
  | 'tasbih'
  | 'islamic-books'
  | 'dates'
  | 'accessories';

export interface Category {
  id: CategoryId;
  name: string;
  banglaName?: string;
  image: string;
  itemCount: number;
  description: string;
  iconName?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: CategoryId;
  categoryName: string;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isFlashSale?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  images: string[];
  description: string;
  highlights: string[];
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  sku: string;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  district: string;
  postalCode: string;
  isDefault?: boolean;
  type: 'home' | 'work' | 'other';
}

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'rocket' | 'sslcommerz' | 'stripe';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  image: string;
  price: number;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'unpaid' | 'pending_verification';
  transactionId?: string;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  couponCode?: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
  trackingSteps: {
    status: OrderStatus;
    title: string;
    description: string;
    completed: boolean;
    date?: string;
  }[];
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  maxDiscount?: number;
  minSpend: number;
  validUntil: string;
  description: string;
  isActive: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  ctaText: string;
  link: string;
  accentColor?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'promo' | 'system';
  read: boolean;
  timestamp: string;
}

export interface FilterState {
  categoryId?: CategoryId | 'all';
  searchQuery: string;
  priceRange: [number, number];
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'latest' | 'popular' | 'price-low' | 'price-high' | 'rating';
}

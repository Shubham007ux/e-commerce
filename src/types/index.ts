export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'seller' | 'admin';
  isVerified: boolean;
  isBanned: boolean;
  addresses: Address[];
  wishlist: string[];
  createdAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Seller {
  id: string;
  userId: string;
  shopName: string;
  ownerName: string;
  gstin: string;
  bankDetails: { bankName: string; accountNo: string; ifsc: string };
  isApproved: boolean;
  totalRevenue: number;
  city: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  mrp: number;
  discount: number;
  category: string;
  subcategory: string;
  images: string[];
  stock: number;
  sku: string;
  sellerId: string;
  sellerName: string;
  ratings: number;
  numReviews: number;
  reviews?: Review[];
  isApproved: boolean;
  isFeatured: boolean;
  tags: string[];
  specifications: { key: string; value: string }[];
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  rating: number;
  comment: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SavedItem {
  product: Product;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  orderStatus: 'placed' | 'confirmed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled' | 'returned';
  couponApplied: string;
  totalAmount: number;
  subtotal: number;
  gstAmount: number;
  shippingCharge: number;
  discount: number;
  courierName: string;
  trackingId: string;
  invoiceUrl: string;
  refundStatus: 'none' | 'pending' | 'processing' | 'refunded';
  createdAt: string;
  deliveredAt: string;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  productImage: string;
  quantity: number;
  price: number;
  sellerId: string;
  sellerName: string;
}

export interface Coupon {
  code: string;
  discountType: 'flat' | 'percentage';
  discountValue: number;
  minOrderAmount: number;
  expiryDate: string;
  isActive: boolean;
  description: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'order' | 'payment' | 'promo' | 'system' | 'stock';
  isRead: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  seen: boolean;
}

export interface Chat {
  id: string;
  participants: { id: string; name: string; role: string }[];
  messages: ChatMessage[];
  productId: string;
  productTitle: string;
  updatedAt: string;
}

export type Category = {
  name: string;
  subcategories: string[];
  icon: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
};

import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, Product, CartItem, Order, Notification, Address, Coupon, SavedItem } from '../types';
import { mockUsers, mockProducts, mockOrders, mockNotifications, mockCoupons } from '../data/mockData';

// Auth Slice
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  role: 'user' | 'seller' | 'admin' | null;
}
const initialAuth: AuthState = { user: null, isAuthenticated: false, role: null };

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuth,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.role = action.payload.role;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.role = null;
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) state.user = { ...state.user, ...action.payload };
    },
  },
});

// Products Slice
interface ProductsState {
  items: Product[];
  filtered: Product[];
  searchQuery: string;
  selectedCategory: string;
  selectedSubcategory: string;
  priceRange: [number, number];
  minRating: number;
  sortBy: string;
  viewMode: 'grid' | 'list';
}
const initialProducts: ProductsState = {
  items: mockProducts,
  filtered: mockProducts,
  searchQuery: '',
  selectedCategory: '',
  selectedSubcategory: '',
  priceRange: [0, 100000],
  minRating: 0,
  sortBy: 'newest',
  viewMode: 'grid',
};

const productsSlice = createSlice({
  name: 'products',
  initialState: initialProducts,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filtered = filterProducts(state);
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      state.selectedSubcategory = '';
      state.filtered = filterProducts(state);
    },
    setSubcategory: (state, action: PayloadAction<string>) => {
      state.selectedSubcategory = action.payload;
      state.filtered = filterProducts(state);
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
      state.filtered = filterProducts(state);
    },
    setMinRating: (state, action: PayloadAction<number>) => {
      state.minRating = action.payload;
      state.filtered = filterProducts(state);
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
      state.filtered = filterProducts(state);
    },
    setViewMode: (state, action: PayloadAction<'grid' | 'list'>) => {
      state.viewMode = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
      state.filtered = filterProducts(state);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const idx = state.items.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
      state.filtered = filterProducts(state);
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
      state.filtered = filterProducts(state);
    },
  },
});

function filterProducts(state: ProductsState): Product[] {
  let result = [...state.items];
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q) ||
      p.sellerName.toLowerCase().includes(q)
    );
  }
  if (state.selectedCategory) {
    result = result.filter(p => p.category === state.selectedCategory);
  }
  if (state.selectedSubcategory) {
    result = result.filter(p => p.subcategory === state.selectedSubcategory);
  }
  result = result.filter(p => p.price >= state.priceRange[0] && p.price <= state.priceRange[1]);
  if (state.minRating > 0) {
    result = result.filter(p => p.ratings >= state.minRating);
  }
  switch (state.sortBy) {
    case 'price_low': result.sort((a, b) => a.price - b.price); break;
    case 'price_high': result.sort((a, b) => b.price - a.price); break;
    case 'rating': result.sort((a, b) => b.ratings - a.ratings); break;
    case 'newest': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    case 'discount': result.sort((a, b) => b.discount - a.discount); break;
  }
  return result;
}

// Cart Slice
interface CartState {
  items: CartItem[];
  savedForLater: SavedItem[];
}
const initialCart: CartState = { items: [], savedForLater: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState: initialCart,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existing = state.items.find(i => i.product.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(i => i.product.id !== action.payload);
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find(i => i.product.id === action.payload.id);
      if (item) item.quantity = Math.max(1, action.payload.quantity);
    },
    clearCart: (state) => {
      state.items = [];
    },
    saveForLater: (state, action: PayloadAction<string>) => {
      const item = state.items.find(i => i.product.id === action.payload);
      if (item) {
        state.savedForLater.push({ product: item.product });
        state.items = state.items.filter(i => i.product.id !== action.payload);
      }
    },
    moveToCart: (state, action: PayloadAction<string>) => {
      const item = state.savedForLater.find(i => i.product.id === action.payload);
      if (item) {
        state.items.push({ product: item.product, quantity: 1 });
        state.savedForLater = state.savedForLater.filter(i => i.product.id !== action.payload);
      }
    },
    removeFromSaved: (state, action: PayloadAction<string>) => {
      state.savedForLater = state.savedForLater.filter(i => i.product.id !== action.payload);
    },
  },
});

// Wishlist Slice
interface WishlistState { items: Product[] }
const initialWishlist: WishlistState = { items: [] };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: initialWishlist,
  reducers: {
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const idx = state.items.findIndex(i => i.id === action.payload.id);
      if (idx !== -1) state.items.splice(idx, 1);
      else state.items.push(action.payload);
    },
  },
});

// Orders Slice
interface OrdersState { orders: Order[] }
const initialOrders: OrdersState = { orders: mockOrders };

const ordersSlice = createSlice({
  name: 'orders',
  initialState: initialOrders,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
    },
    updateOrderStatus: (state, action: PayloadAction<{ id: string; status: Order['orderStatus']; courierName?: string; trackingId?: string }>) => {
      const order = state.orders.find(o => o.id === action.payload.id);
      if (order) {
        order.orderStatus = action.payload.status;
        if (action.payload.courierName) order.courierName = action.payload.courierName;
        if (action.payload.trackingId) order.trackingId = action.payload.trackingId;
        if (action.payload.status === 'delivered') order.deliveredAt = new Date().toISOString();
      }
    },
    cancelOrder: (state, action: PayloadAction<string>) => {
      const order = state.orders.find(o => o.id === action.payload);
      if (order) {
        order.orderStatus = 'cancelled';
        order.refundStatus = 'pending';
      }
    },
    updateRefundStatus: (state, action: PayloadAction<{ id: string; status: Order['refundStatus'] }>) => {
      const order = state.orders.find(o => o.id === action.payload.id);
      if (order) order.refundStatus = action.payload.status;
    },
  },
});

// Notifications Slice
interface NotificationsState { notifications: Notification[] }
const initialNotifications: NotificationsState = { notifications: mockNotifications };

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: initialNotifications,
  reducers: {
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.unshift(action.payload);
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const n = state.notifications.find(n => n.id === action.payload);
      if (n) n.isRead = true;
    },
    markAllRead: (state) => {
      state.notifications.forEach(n => n.isRead = true);
    },
  },
});

// UI Slice
interface UIState {
  darkMode: boolean;
  sidebarOpen: boolean;
  toast: { message: string; type: 'success' | 'error' | 'info'; show: boolean };
  chatOpen: boolean;
  searchOpen: boolean;
}
const initialUI: UIState = {
  darkMode: false,
  sidebarOpen: false,
  toast: { message: '', type: 'info', show: false },
  chatOpen: false,
  searchOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: initialUI,
  reducers: {
    toggleDarkMode: (state) => { state.darkMode = !state.darkMode; },
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    showToast: (state, action: PayloadAction<{ message: string; type: 'success' | 'error' | 'info' }>) => {
      state.toast = { ...action.payload, show: true };
    },
    hideToast: (state) => { state.toast.show = false; },
    toggleChat: (state) => { state.chatOpen = !state.chatOpen; },
    toggleSearch: (state) => { state.searchOpen = !state.searchOpen; },
  },
});

// Addresses Slice
interface AddressesState { addresses: Address[] }
const initialAddresses: AddressesState = { addresses: mockUsers[0].addresses };

const addressesSlice = createSlice({
  name: 'addresses',
  initialState: initialAddresses,
  reducers: {
    addAddress: (state, action: PayloadAction<Address>) => {
      if (action.payload.isDefault) state.addresses.forEach(a => a.isDefault = false);
      state.addresses.push(action.payload);
    },
    updateAddress: (state, action: PayloadAction<Address>) => {
      const idx = state.addresses.findIndex(a => a.id === action.payload.id);
      if (idx !== -1) {
        if (action.payload.isDefault) state.addresses.forEach(a => a.isDefault = false);
        state.addresses[idx] = action.payload;
      }
    },
    deleteAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter(a => a.id !== action.payload);
    },
  },
});

// Coupons Slice
interface CouponsState { coupons: Coupon[]; appliedCoupon: Coupon | null }
const initialCoupons: CouponsState = { coupons: mockCoupons, appliedCoupon: null };

const couponsSlice = createSlice({
  name: 'coupons',
  initialState: initialCoupons,
  reducers: {
    applyCoupon: (state, action: PayloadAction<Coupon>) => {
      state.appliedCoupon = action.payload;
    },
    removeCoupon: (state) => {
      state.appliedCoupon = null;
    },
  },
});

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    products: productsSlice.reducer,
    cart: cartSlice.reducer,
    wishlist: wishlistSlice.reducer,
    orders: ordersSlice.reducer,
    notifications: notificationsSlice.reducer,
    ui: uiSlice.reducer,
    addresses: addressesSlice.reducer,
    coupons: couponsSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const {
  login: loginAction, logout: logoutAction, updateProfile,
} = authSlice.actions;

export const {
  setSearchQuery, setCategory, setSubcategory, setPriceRange, setMinRating,
  setSortBy, setViewMode, addProduct, updateProduct, deleteProduct,
} = productsSlice.actions;

export const {
  addToCart, removeFromCart, updateQuantity, clearCart,
  saveForLater, moveToCart, removeFromSaved,
} = cartSlice.actions;

export const { toggleWishlist } = wishlistSlice.actions;

export const {
  addOrder, updateOrderStatus, cancelOrder, updateRefundStatus,
} = ordersSlice.actions;

export const {
  addNotification, markAsRead, markAllRead,
} = notificationsSlice.actions;

export const {
  toggleDarkMode, toggleSidebar, showToast, hideToast, toggleChat, toggleSearch,
} = uiSlice.actions;

export const {
  addAddress, updateAddress, deleteAddress,
} = addressesSlice.actions;

export const {
  applyCoupon, removeCoupon,
} = couponsSlice.actions;

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, logoutAction, hideToast, markAllRead, toggleChat } from '../redux/store';

// Toast Component
export const Toast: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const toast = useSelector((s: RootState) => s.ui.toast);

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => dispatch(hideToast()), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show, dispatch]);

  if (!toast.show) return null;

  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-nexcart',
  };

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
  };

  return (
    <div className="fixed top-4 right-4 z-[100] animate-slide-up">
      <div className={`${colors[toast.type]} text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[280px]`}>
        <span className="text-lg">{icons[toast.type]}</span>
        <span className="text-sm font-medium">{toast.message}</span>
        <button onClick={() => dispatch(hideToast())} className="ml-auto text-white/80 hover:text-white">✕</button>
      </div>
    </div>
  );
};

// Notification Dropdown
const NotificationDropdown: React.FC = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const notifications = useSelector((s: RootState) => s.notifications.notifications);
  const unread = notifications.filter(n => !n.isRead).length;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className="relative p-2 text-gray-600 hover:text-nexcart transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        {unread > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-bounce-in">{unread}</span>}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 animate-slide-up overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-navy">Notifications</h3>
            <button onClick={() => dispatch(markAllRead())} className="text-xs text-nexcart hover:underline">Mark all read</button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.slice(0, 5).map(n => (
              <div key={n.id} className={`p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!n.isRead ? 'bg-nexcart/5' : ''}`}>
                <p className="text-sm text-gray-700">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>
          <Link to="/orders" className="block p-3 text-center text-sm text-nexcart hover:bg-gray-50" onClick={() => setOpen(false)}>View all notifications</Link>
        </div>
      )}
    </div>
  );
};

// ChatBot
export const ChatBot: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const chatOpen = useSelector((s: RootState) => s.ui.chatOpen);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: 'Hi! 👋 I\'m NexBot, your shopping assistant. How can I help you today?', isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput('');

    setTimeout(() => {
      let response = '';
      const lower = userMsg.toLowerCase();
      if (lower.includes('order') || lower.includes('track')) {
        response = 'You can track your orders in the Orders section. Go to Profile → My Orders to see the latest status. 📦';
      } else if (lower.includes('return') || lower.includes('refund')) {
        response = 'You can request a return within 7 days of delivery. Go to Orders → Select Order → Request Return. Refunds are processed within 5-7 business days. 💰';
      } else if (lower.includes('payment') || lower.includes('upi') || lower.includes('razorpay')) {
        response = 'We accept UPI, Credit/Debit Cards, Net Banking, and COD. All payments are secured via Razorpay. 💳';
      } else if (lower.includes('shipping') || lower.includes('delivery')) {
        response = 'Free shipping on orders above ₹499! Standard delivery takes 3-7 business days across India. 🚚';
      } else if (lower.includes('boat') || lower.includes('earphone')) {
        response = 'The boAt Airdopes 141 is a bestseller at ₹999! 42H playtime, IPX4 water resistant. Check it out in Electronics! 🎧';
      } else if (lower.includes('coupon') || lower.includes('discount')) {
        response = 'Try these coupons: NEXCART10 (10% off), INDIA50 (₹50 off), WELCOME100 (₹100 off on first order)! 🎉';
      } else {
        response = 'I can help with orders, returns, payments, shipping, and product info. What would you like to know? 😊';
      }
      setMessages(prev => [...prev, { text: response, isBot: true }]);
    }, 800);
  };

  return (
    <>
      <button
        onClick={() => dispatch(toggleChat())}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-nexcart rounded-full shadow-lg flex items-center justify-center text-white hover:bg-nexcart-dark transition-all hover:scale-110"
      >
        {chatOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        )}
      </button>
      {chatOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-slide-up">
          <div className="bg-nexcart p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg">🤖</div>
              <div>
                <h3 className="font-semibold">NexBot</h3>
                <p className="text-xs text-white/80">AI Shopping Assistant</p>
              </div>
            </div>
          </div>
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.isBot ? 'bg-gray-100 text-gray-700 rounded-bl-sm' : 'bg-nexcart text-white rounded-br-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-100 flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-nexcart"
            />
            <button onClick={handleSend} className="w-10 h-10 bg-nexcart text-white rounded-full flex items-center justify-center hover:bg-nexcart-dark transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// Navbar
export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated } = useSelector((s: RootState) => s.auth);
  const cartItems = useSelector((s: RootState) => s.cart.items);
  const wishlistItems = useSelector((s: RootState) => s.wishlist.items);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const isSeller = location.pathname.startsWith('/seller');
  const isAdmin = location.pathname.startsWith('/admin');

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logoutAction());
    setProfileOpen(false);
    navigate('/');
  };

  if (isSeller || isAdmin) return null;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-nexcart rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg font-[var(--font-display)]">N</span>
            </div>
            <span className="text-xl font-bold text-navy font-[var(--font-display)] hidden sm:block">Nex<span className="text-nexcart">Cart</span></span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder='Search "Gaming laptop under 60000" or "boAt earphones"...'
                className="w-full pl-4 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nexcart/50 focus:border-nexcart text-sm"
              />
              <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-nexcart text-white rounded-md hover:bg-nexcart-dark transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
            </div>
          </form>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/products" className={`text-sm font-medium hover:text-nexcart transition-colors ${location.pathname === '/products' ? 'text-nexcart' : 'text-gray-600'}`}>Products</Link>
            <Link to="/products?category=Electronics" className="text-sm font-medium text-gray-600 hover:text-nexcart transition-colors">Electronics</Link>
            <Link to="/products?category=Fashion" className="text-sm font-medium text-gray-600 hover:text-nexcart transition-colors">Fashion</Link>
            <Link to="/products?category=Home+%26+Kitchen" className="text-sm font-medium text-gray-600 hover:text-nexcart transition-colors">Home</Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <NotificationDropdown />
                <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-nexcart transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  {wishlistItems.length > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-nexcart text-white text-xs rounded-full flex items-center justify-center">{wishlistItems.length}</span>}
                </Link>
                <Link to="/cart" className="relative p-2 text-gray-600 hover:text-nexcart transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
                  {totalCartItems > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-nexcart text-white text-xs rounded-full flex items-center justify-center">{totalCartItems}</span>}
                </Link>
                <div className="relative" ref={profileRef}>
                  <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-nexcart/10 rounded-full flex items-center justify-center">
                      <span className="text-nexcart font-semibold text-sm">{user?.name?.charAt(0) || 'U'}</span>
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-gray-700">{user?.name?.split(' ')[0]}</span>
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-slide-up z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="font-medium text-navy text-sm">{user?.name}</p>
                        <p className="text-xs text-gray-400">{user?.email}</p>
                      </div>
                      <Link to="/orders" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">📦 My Orders</Link>
                      <Link to="/wishlist" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">❤️ Wishlist</Link>
                      <Link to="/profile" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">👤 Profile</Link>
                      {user?.role === 'seller' && <Link to="/seller" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">🏪 Seller Panel</Link>}
                      {user?.role === 'admin' && <Link to="/admin" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">⚙️ Admin Panel</Link>}
                      <hr className="my-1" />
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">🚪 Logout</button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-nexcart transition-colors">Login</Link>
                <Link to="/register" className="btn-primary text-sm !py-2 !px-4">Register</Link>
              </div>
            )}
            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-gray-600 hover:text-nexcart">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden pb-4 animate-slide-up">
            <form onSubmit={handleSearch} className="mb-3">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-nexcart/50"
              />
            </form>
            <div className="space-y-1">
              <Link to="/products" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">All Products</Link>
              <Link to="/products?category=Electronics" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Electronics</Link>
              <Link to="/products?category=Fashion" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Fashion</Link>
              <Link to="/products?category=Home+%26+Kitchen" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Home & Kitchen</Link>
              <Link to="/products?category=Sports" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Sports</Link>
              <Link to="/products?category=Books" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Books</Link>
              <Link to="/products?category=Beauty" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Beauty</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Footer
export const Footer: React.FC = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/seller') || location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-navy text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-nexcart rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold text-white">Nex<span className="text-nexcart">Cart</span></span>
            </div>
            <p className="text-sm text-gray-400 mb-4">India's trusted multi-vendor marketplace. Shop from thousands of sellers across the country.</p>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-nexcart transition-colors cursor-pointer text-xs">📱</div>
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-nexcart transition-colors cursor-pointer text-xs">🐦</div>
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-nexcart transition-colors cursor-pointer text-xs">📷</div>
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-nexcart transition-colors cursor-pointer text-xs">▶️</div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/products?category=Electronics" className="text-sm hover:text-nexcart transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Fashion" className="text-sm hover:text-nexcart transition-colors">Fashion</Link></li>
              <li><Link to="/products?category=Home+%26+Kitchen" className="text-sm hover:text-nexcart transition-colors">Home & Kitchen</Link></li>
              <li><Link to="/products?category=Sports" className="text-sm hover:text-nexcart transition-colors">Sports</Link></li>
              <li><Link to="/products?category=Books" className="text-sm hover:text-nexcart transition-colors">Books</Link></li>
              <li><Link to="/products?category=Beauty" className="text-sm hover:text-nexcart transition-colors">Beauty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-2">
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Help Center</span></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Returns & Refunds</span></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Shipping Info</span></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">GST Information</span></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Contact Us</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Sell on NexCart</h4>
            <ul className="space-y-2">
              <li><Link to="/register" className="text-sm hover:text-nexcart transition-colors">Become a Seller</Link></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Seller Dashboard</span></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Seller Policies</span></li>
              <li><span className="text-sm hover:text-nexcart transition-colors cursor-pointer">Seller Support</span></li>
            </ul>
            <div className="mt-6">
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Payments</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-white/10 rounded text-xs">UPI</span>
                <span className="px-2 py-1 bg-white/10 rounded text-xs">Razorpay</span>
                <span className="px-2 py-1 bg-white/10 rounded text-xs">Cards</span>
                <span className="px-2 py-1 bg-white/10 rounded text-xs">COD</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">© 2026 NexCart India.All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-400">
            <span className="hover:text-nexcart cursor-pointer">Privacy Policy</span>
            <span className="hover:text-nexcart cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

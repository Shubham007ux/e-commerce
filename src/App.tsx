import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';
import { store, AppDispatch, setSearchQuery, setCategory, setSortBy } from './redux/store';
import { Navbar, Footer, Toast, ChatBot } from './components/Layout';
import Home from './pages/Home';
import { LoginPage, RegisterPage } from './pages/Auth';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/Cart';
import { OrdersPage, WishlistPage, ProfilePage } from './pages/UserPages';
import { SellerLayout, SellerDashboard, SellerProducts, SellerInventory, SellerOrders } from './pages/SellerPages';
import { AdminLayout, AdminDashboard, AdminUsers, AdminSellers, AdminProducts, AdminOrders } from './pages/AdminPages';

// Scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Sync URL params with Redux
const UrlSync: React.FC = () => {
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (location.pathname === '/products') {
      const params = new URLSearchParams(location.search);
      const search = params.get('search');
      const category = params.get('category');
      const sort = params.get('sort');
      if (search) dispatch(setSearchQuery(search));
      if (category) dispatch(setCategory(decodeURIComponent(category)));
      if (sort) dispatch(setSortBy(sort));
    }
  }, [location.search, location.pathname, dispatch]);

  return null;
};

const AppContent: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <UrlSync />
      <Toast />
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          
          {/* User Routes */}
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          
          {/* Seller Routes */}
          <Route path="/seller" element={<SellerLayout><SellerDashboard /></SellerLayout>} />
          <Route path="/seller/products" element={<SellerLayout><SellerProducts /></SellerLayout>} />
          <Route path="/seller/inventory" element={<SellerLayout><SellerInventory /></SellerLayout>} />
          <Route path="/seller/orders" element={<SellerLayout><SellerOrders /></SellerLayout>} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/users" element={<AdminLayout><AdminUsers /></AdminLayout>} />
          <Route path="/admin/sellers" element={<AdminLayout><AdminSellers /></AdminLayout>} />
          <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
          <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
          
          {/* 404 */}
          <Route path="*" element={
            <div className="max-w-lg mx-auto px-4 py-20 text-center">
              <div className="text-8xl mb-4">🔍</div>
              <h1 className="text-3xl font-bold text-navy mb-2">404 - Page Not Found</h1>
              <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
              <a href="/" className="btn-primary">Go Home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
      <ChatBot />
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;

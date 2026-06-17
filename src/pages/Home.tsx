import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch, showToast, addToCart } from '../redux/store';
import { formatPrice } from '../utils/helpers';
import { categories } from '../data/mockData';
import { Product } from '../types';

const ProductCard: React.FC<{ product: Product; onAddToCart: () => void }> = ({ product, onAddToCart }) => (
  <div className="card group cursor-pointer" onClick={() => window.location.href = `/product/${product.id}`}>
    <div className="relative overflow-hidden">
      <img src={product.images[0]} alt={product.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
      {product.discount > 0 && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">{product.discount}% OFF</span>
      )}
      {product.stock === 0 && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">Out of Stock</span>
        </div>
      )}
      {product.isFeatured && (
        <span className="absolute top-2 right-2 bg-nexcart text-white text-xs font-bold px-2 py-1 rounded">⭐ Featured</span>
      )}
    </div>
    <div className="p-4">
      <p className="text-xs text-gray-400 mb-1">{product.sellerName}</p>
      <h3 className="font-semibold text-navy text-sm line-clamp-2 mb-2 min-h-[2.5rem]">{product.title}</h3>
      <div className="flex items-center gap-1 mb-2">
        <div className="flex items-center bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">
          {product.ratings} <span className="ml-0.5">★</span>
        </div>
        <span className="text-xs text-gray-400">({product.numReviews.toLocaleString('en-IN')})</span>
      </div>
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-lg font-bold text-navy">{formatPrice(product.price)}</span>
        {product.mrp > product.price && (
          <>
            <span className="text-sm text-gray-400 line-through">{formatPrice(product.mrp)}</span>
            <span className="text-sm font-semibold text-green-600">{product.discount}% off</span>
          </>
        )}
      </div>
      {product.stock > 0 && product.stock < 10 && (
        <p className="text-xs text-orange-500 font-medium mb-2">🔥 Only {product.stock} left!</p>
      )}
      <button
        onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
        disabled={product.stock === 0}
        className="w-full btn-primary text-sm !py-2 disabled:bg-gray-300 disabled:text-gray-500"
      >
        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
      </button>
    </div>
  </div>
);

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const allProducts = useSelector((s: RootState) => s.products.items);
  const featured = allProducts.filter(p => p.isFeatured && p.stock > 0);
  const topDeals = [...allProducts].filter(p => p.discount >= 40 && p.stock > 0).sort((a, b) => b.discount - a.discount).slice(0, 6);
  const electronics = allProducts.filter(p => p.category === 'Electronics' && p.stock > 0).slice(0, 6);
  const fashion = allProducts.filter(p => p.category === 'Fashion' && p.stock > 0).slice(0, 6);

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
    dispatch(showToast({ message: `${product.title} added to cart!`, type: 'success' }));
  };

  const quickSearches = [
    'Gaming laptop under 60000',
    'Best earphones below 1000',
    'Formal shirt for men',
    'Kitchen appliances India',
    'Running shoes under 3000',
    'Skincare under 500',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy via-navy-light to-navy-lighter overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-nexcart rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-nexcart-light rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-nexcart/10 border border-nexcart/30 rounded-full px-4 py-1.5 mb-4">
                <span className="w-2 h-2 bg-nexcart rounded-full animate-pulse"></span>
                <span className="text-nexcart text-sm font-medium">India's #1 Multi-Vendor Platform</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white font-[var(--font-display)] leading-tight mb-4">
                Shop From <span className="text-gradient">Trusted</span> Indian Sellers
              </h1>
              <p className="text-gray-300 text-lg mb-6 max-w-lg">
                Discover millions of products from verified sellers across India. Fast delivery, secure payments, and the best deals — guaranteed! 🇮🇳
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/products" className="btn-primary !py-3 !px-8 text-base">Shop Now →</Link>
                <Link to="/register" className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg transition-all">Sell on NexCart</Link>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Free Shipping 499+
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> COD Available
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> 7-Day Returns
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="bg-gradient-to-br from-nexcart/20 to-transparent rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                  <div className="grid grid-cols-2 gap-4">
                    {featured.slice(0, 4).map(p => (
                      <Link key={p.id} to={`/product/${p.id}`} className="bg-white/10 rounded-xl p-3 backdrop-blur-sm hover:bg-white/20 transition-all group">
                        <img src={p.images[0]} alt={p.title} className="w-full h-28 object-cover rounded-lg mb-2 group-hover:scale-105 transition-transform" />
                        <p className="text-white text-xs font-medium truncate">{p.title}</p>
                        <p className="text-nexcart text-sm font-bold">{formatPrice(p.price)}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Smart Search */}
      <section className="bg-white py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-lg">🤖</span>
            <h3 className="font-semibold text-navy">AI-Powered Smart Search</h3>
            <span className="badge bg-nexcart/10 text-nexcart">NEW</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickSearches.map(q => (
              <Link
                key={q}
                to={`/products?search=${encodeURIComponent(q)}`}
                className="px-3 py-1.5 bg-gray-100 hover:bg-nexcart/10 hover:text-nexcart rounded-full text-sm text-gray-600 transition-all cursor-pointer"
              >
                "{q}"
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">Shop by Category</h2>
            <Link to="/products" className="text-nexcart text-sm font-medium hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="card p-4 text-center hover:border-nexcart/30 group cursor-pointer"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <p className="text-sm font-medium text-navy group-hover:text-nexcart transition-colors">{cat.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">⭐ Featured Products</h2>
              <p className="text-sm text-gray-500 mt-1">Handpicked by our team for you</p>
            </div>
            <Link to="/products" className="text-nexcart text-sm font-medium hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.slice(0, 8).map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={() => handleAddToCart(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Deals Banner */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-nexcart to-nexcart-dark rounded-2xl p-8 md:p-12 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-3xl font-bold font-[var(--font-display)] mb-2">🔥 Deal of the Day</h2>
                <p className="text-white/80">Up to 60% off on top brands. Limited time offer!</p>
                <div className="flex gap-4 mt-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                    <p className="text-2xl font-bold">23</p>
                    <p className="text-xs text-white/70">Hours</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                    <p className="text-2xl font-bold">45</p>
                    <p className="text-xs text-white/70">Minutes</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-white/70">Seconds</p>
                  </div>
                </div>
              </div>
              <Link to="/products?sort=discount" className="bg-white text-nexcart font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
                Shop Deals →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Top Deals */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">🏷️ Top Deals</h2>
            <Link to="/products?sort=discount" className="text-nexcart text-sm font-medium hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {topDeals.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={() => handleAddToCart(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* Electronics Section */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">💻 Electronics</h2>
            <Link to="/products?category=Electronics" className="text-nexcart text-sm font-medium hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {electronics.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={() => handleAddToCart(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* Fashion Section */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">👗 Fashion</h2>
            <Link to="/products?category=Fashion" className="text-nexcart text-sm font-medium hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {fashion.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={() => handleAddToCart(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders above ₹499' },
              { icon: '🔒', title: 'Secure Payments', desc: 'Razorpay & UPI enabled' },
              { icon: '↩️', title: '7-Day Returns', desc: 'Easy return policy' },
              { icon: '🏆', title: 'Verified Sellers', desc: 'Trusted Indian sellers' },
            ].map(badge => (
              <div key={badge.title} className="bg-white rounded-xl p-6 text-center border border-gray-100">
                <div className="text-3xl mb-2">{badge.icon}</div>
                <h3 className="font-semibold text-navy text-sm">{badge.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

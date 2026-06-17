import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, setSearchQuery, setCategory, setSubcategory, setPriceRange, setMinRating, setSortBy, setViewMode, addToCart, showToast } from '../redux/store';
import { formatPrice } from '../utils/helpers';
import { categories } from '../data/mockData';
import { Product } from '../types';

const ProductList: React.FC = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const { filtered, searchQuery, selectedCategory, selectedSubcategory, sortBy, viewMode } = useSelector((s: RootState) => s.products);
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(100000);

  useEffect(() => {
    const cat = searchParams.get('category');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort');
    if (cat) dispatch(setCategory(cat));
    if (search) dispatch(setSearchQuery(search));
    if (sort) dispatch(setSortBy(sort));
    return () => {
      dispatch(setSearchQuery(''));
      dispatch(setCategory(''));
      dispatch(setSubcategory(''));
      dispatch(setSortBy('newest'));
    };
  }, [searchParams, dispatch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setSearchQuery(localSearch));
  };

  const handleCategoryClick = (cat: string) => {
    if (selectedCategory === cat) {
      dispatch(setCategory(''));
    } else {
      dispatch(setCategory(cat));
    }
  };

  const handlePriceFilter = () => {
    dispatch(setPriceRange([priceMin, priceMax]));
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
    dispatch(showToast({ message: `${product.title} added to cart!`, type: 'success' }));
  };

  const activeCategory = categories.find(c => c.name === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-nexcart">Home</Link>
        <span>/</span>
        <span className="text-navy font-medium">{selectedCategory || 'All Products'}</span>
        {searchQuery && <><span>/</span><span className="text-nexcart">Search: "{searchQuery}"</span></>}
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative max-w-2xl">
          <input
            type="text"
            value={localSearch}
            onChange={e => setLocalSearch(e.target.value)}
            placeholder='🤖 Try: "Gaming laptop under 60000" or "Best earphones below 1000"'
            className="w-full pl-4 pr-24 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-nexcart/50 focus:border-nexcart text-sm"
          />
          <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 px-4 py-2 bg-nexcart text-white rounded-lg hover:bg-nexcart-dark transition-colors text-sm font-medium">
            AI Search
          </button>
        </div>
      </form>

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-64 shrink-0`}>
          <div className="bg-white rounded-xl border border-gray-100 p-4 sticky top-20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-navy">Filters</h3>
              <button onClick={() => { dispatch(setCategory('')); dispatch(setSubcategory('')); dispatch(setPriceRange([0, 100000])); dispatch(setMinRating(0)); }} className="text-xs text-nexcart hover:underline">Clear All</button>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Category</h4>
              <div className="space-y-1">
                <button onClick={() => dispatch(setCategory(''))} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!selectedCategory ? 'bg-nexcart/10 text-nexcart font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                  All Categories
                </button>
                {categories.map(cat => (
                  <button key={cat.name} onClick={() => handleCategoryClick(cat.name)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat.name ? 'bg-nexcart/10 text-nexcart font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Subcategories */}
            {activeCategory && (
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Subcategory</h4>
                <div className="space-y-1">
                  <button onClick={() => dispatch(setSubcategory(''))} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${!selectedSubcategory ? 'bg-nexcart/10 text-nexcart font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                    All
                  </button>
                  {activeCategory.subcategories.map(sub => (
                    <button key={sub} onClick={() => dispatch(setSubcategory(sub))} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedSubcategory === sub ? 'bg-nexcart/10 text-nexcart font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Price Range</h4>
              <div className="flex gap-2 mb-2">
                <input type="number" value={priceMin} onChange={e => setPriceMin(Number(e.target.value))} placeholder="Min" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                <input type="number" value={priceMax} onChange={e => setPriceMax(Number(e.target.value))} placeholder="Max" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
              </div>
              <button onClick={handlePriceFilter} className="w-full py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Apply</button>
              <div className="flex flex-wrap gap-1 mt-2">
                {[{ label: 'Under ₹500', min: 0, max: 500 }, { label: '₹500-₹2000', min: 500, max: 2000 }, { label: '₹2000-₹10000', min: 2000, max: 10000 }, { label: 'Above ₹10000', min: 10000, max: 100000 }].map(r => (
                  <button key={r.label} onClick={() => { setPriceMin(r.min); setPriceMax(r.max); dispatch(setPriceRange([r.min, r.max])); }} className="px-2 py-1 bg-gray-50 hover:bg-nexcart/10 text-xs text-gray-600 rounded transition-colors">{r.label}</button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Minimum Rating</h4>
              <div className="space-y-1">
                {[4, 3, 2, 1].map(r => (
                  <button key={r} onClick={() => dispatch(setMinRating(r))} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 w-full">
                    {'★'.repeat(r)}{'☆'.repeat(5 - r)} <span className="text-xs">& up</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden px-3 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
                ☰ Filters
              </button>
              <span className="text-sm text-gray-500">{filtered.length} products found</span>
            </div>
            <div className="flex items-center gap-2">
              <select value={sortBy} onChange={e => dispatch(setSortBy(e.target.value))} className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-nexcart/50">
                <option value="newest">Newest First</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Best Discount</option>
              </select>
              <div className="hidden sm:flex border border-gray-200 rounded-lg overflow-hidden">
                <button onClick={() => dispatch(setViewMode('grid'))} className={`p-2 ${viewMode === 'grid' ? 'bg-nexcart text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                </button>
                <button onClick={() => dispatch(setViewMode('list'))} className={`p-2 ${viewMode === 'list' ? 'bg-nexcart text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategory || selectedSubcategory || searchQuery) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-nexcart/10 text-nexcart text-sm rounded-full">
                  Search: "{searchQuery}"
                  <button onClick={() => { dispatch(setSearchQuery('')); setLocalSearch(''); }} className="ml-1 hover:text-nexcart-dark">✕</button>
                </span>
              )}
              {selectedCategory && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-nexcart/10 text-nexcart text-sm rounded-full">
                  {selectedCategory}
                  <button onClick={() => dispatch(setCategory(''))} className="ml-1">✕</button>
                </span>
              )}
              {selectedSubcategory && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-nexcart/10 text-nexcart text-sm rounded-full">
                  {selectedSubcategory}
                  <button onClick={() => dispatch(setSubcategory(''))} className="ml-1">✕</button>
                </span>
              )}
            </div>
          )}

          {/* Products */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-navy mb-2">No products found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your filters or search query</p>
              <button onClick={() => { dispatch(setCategory('')); dispatch(setSearchQuery('')); dispatch(setPriceRange([0, 100000])); setLocalSearch(''); }} className="btn-primary">Clear Filters</button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map(p => (
                <div key={p.id} className="card group cursor-pointer" onClick={() => window.location.href = `/product/${p.id}`}>
                  <div className="relative overflow-hidden">
                    <img src={p.images[0]} alt={p.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    {p.discount > 0 && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">{p.discount}% OFF</span>}
                    {p.stock === 0 && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold text-sm">Out of Stock</span></div>}
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-400 mb-1">{p.sellerName}</p>
                    <h3 className="font-medium text-navy text-sm line-clamp-2 mb-1 min-h-[2.5rem]">{p.title}</h3>
                    <div className="flex items-center gap-1 mb-1">
                      <span className="bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">{p.ratings} ★</span>
                      <span className="text-xs text-gray-400">({p.numReviews.toLocaleString('en-IN')})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-lg font-bold text-navy">{formatPrice(p.price)}</span>
                      {p.mrp > p.price && <><span className="text-xs text-gray-400 line-through">{formatPrice(p.mrp)}</span><span className="text-xs font-semibold text-green-600">{p.discount}% off</span></>}
                    </div>
                    <button onClick={e => { e.stopPropagation(); handleAddToCart(p); }} disabled={p.stock === 0} className="w-full btn-primary text-xs !py-2 disabled:bg-gray-300 disabled:text-gray-500">
                      {p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(p => (
                <div key={p.id} className="card flex cursor-pointer" onClick={() => window.location.href = `/product/${p.id}`}>
                  <div className="relative w-40 sm:w-48 shrink-0">
                    <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                    {p.discount > 0 && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">{p.discount}% OFF</span>}
                  </div>
                  <div className="p-4 flex-1">
                    <p className="text-xs text-gray-400 mb-1">{p.sellerName}</p>
                    <h3 className="font-semibold text-navy mb-1">{p.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-2">{p.description}</p>
                    <div className="flex items-center gap-1 mb-2">
                      <span className="bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">{p.ratings} ★</span>
                      <span className="text-xs text-gray-400">({p.numReviews.toLocaleString('en-IN')})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-xl font-bold text-navy">{formatPrice(p.price)}</span>
                      {p.mrp > p.price && <><span className="text-sm text-gray-400 line-through">{formatPrice(p.mrp)}</span><span className="text-sm font-semibold text-green-600">{p.discount}% off</span></>}
                    </div>
                    <div className="flex gap-2">
                      <button onClick={e => { e.stopPropagation(); handleAddToCart(p); }} disabled={p.stock === 0} className="btn-primary text-sm !py-2 disabled:bg-gray-300 disabled:text-gray-500">
                        {p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                      <Link to={`/product/${p.id}`} onClick={e => e.stopPropagation()} className="btn-outline text-sm !py-2 !px-4">View Details</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;

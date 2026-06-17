import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, addToCart, showToast, toggleWishlist } from '../redux/store';
import { formatPrice, calculateShipping, analyzeSentiment, getSentimentEmoji } from '../utils/helpers';
import { Review } from '../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const allProducts = useSelector((s: RootState) => s.products.items);
  const wishlistItems = useSelector((s: RootState) => s.wishlist.items);
  const product = allProducts.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState<Review[]>([
    { id: 'r1', userId: 'u1', userName: 'Aarav Sharma', productId: id || '', rating: 5, comment: 'Great product! Amazing battery life and build quality. Totally worth the price.', sentiment: 'positive', createdAt: '2024-10-15' },
    { id: 'r2', userId: 'u2', userName: 'Priya Patel', productId: id || '', rating: 4, comment: 'Good value for money. Works well. Delivery was on time.', sentiment: 'positive', createdAt: '2024-10-18' },
    { id: 'r3', userId: 'u3', userName: 'Rohit Verma', productId: id || '', rating: 3, comment: 'Average product. Could be better. Packaging was okay.', sentiment: 'neutral', createdAt: '2024-10-20' },
    { id: 'r4', userId: 'u4', userName: 'Sneha Iyer', productId: id || '', rating: 2, comment: 'Disappointed with the quality. Expected better. Waste of money.', sentiment: 'negative', createdAt: '2024-10-22' },
  ]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return allProducts.filter(p => p.category === product.category && p.id !== product.id && p.stock > 0).slice(0, 4);
  }, [product, allProducts]);

  const alsoBought = useMemo(() => {
    if (!product) return [];
    return allProducts.filter(p => p.id !== product.id && p.stock > 0).sort(() => Math.random() - 0.5).slice(0, 4);
  }, [product, allProducts]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">😔</div>
        <h2 className="text-2xl font-bold text-navy mb-2">Product Not Found</h2>
        <p className="text-gray-500 mb-4">The product you're looking for doesn't exist</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  const isWishlisted = wishlistItems.some(i => i.id === product.id);
  const shipping = calculateShipping(product.price * quantity);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) dispatch(addToCart(product));
    dispatch(showToast({ message: `${product.title} added to cart!`, type: 'success' }));
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) dispatch(addToCart(product));
    navigate('/cart');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    const sentiment = analyzeSentiment(reviewText);
    const newReview: Review = {
      id: 'r_' + Date.now(), userId: 'u1', userName: 'Aarav Sharma',
      productId: product.id, rating: reviewRating, comment: reviewText,
      sentiment, createdAt: new Date().toISOString()
    };
    setReviews(prev => [newReview, ...prev]);
    setReviewText('');
    dispatch(showToast({ message: `Review submitted! Sentiment: ${sentiment} ${getSentimentEmoji(sentiment)}`, type: 'success' }));
  };

  const positiveCount = reviews.filter(r => r.sentiment === 'positive').length;
  const sentimentSummary = reviews.length > 0 ? Math.round((positiveCount / reviews.length) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-nexcart">Home</Link><span>/</span>
        <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-nexcart">{product.category}</Link><span>/</span>
        <span className="text-navy font-medium truncate">{product.title}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div>
          <div className="relative bg-white rounded-xl border border-gray-100 overflow-hidden mb-3"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <img src={product.images[selectedImage]} alt={product.title} className="w-full h-80 md:h-[450px] object-cover" />
            {zoomed && (
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: `url(${product.images[selectedImage]})`,
                backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                backgroundSize: '200%',
                backgroundRepeat: 'no-repeat'
              }} />
            )}
            {product.discount > 0 && <span className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg">{product.discount}% OFF</span>}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-nexcart' : 'border-gray-200'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge bg-nexcart/10 text-nexcart">{product.category}</span>
            <span className="badge bg-gray-100 text-gray-600">{product.subcategory}</span>
            {product.isFeatured && <span className="badge bg-yellow-100 text-yellow-700">⭐ Featured</span>}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-navy mb-2">{product.title}</h1>
          <p className="text-sm text-gray-500 mb-4">Sold by <span className="text-nexcart font-medium">{product.sellerName}</span></p>

          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">{product.ratings} ★</span>
            <span className="text-sm text-gray-500">{product.numReviews.toLocaleString('en-IN')} ratings</span>
          </div>

          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-3xl font-bold text-navy">{formatPrice(product.price)}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.mrp)}</span>
                <span className="text-lg font-bold text-green-600">{product.discount}% off</span>
              </>
            )}
          </div>
          <p className="text-xs text-gray-500 mb-4">Inclusive of all taxes. GST: CGST 9% + SGST 9%</p>

          {/* Stock Status */}
          {product.stock === 0 ? (
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium mb-4">❌ Out of Stock</div>
          ) : product.stock < 10 ? (
            <div className="bg-orange-50 text-orange-600 px-4 py-2 rounded-lg text-sm font-medium mb-4">🔥 Only {product.stock} left in stock!</div>
          ) : (
            <div className="bg-green-50 text-green-600 px-4 py-2 rounded-lg text-sm font-medium mb-4">✅ In Stock</div>
          )}

          {/* Quantity */}
          {product.stock > 0 && (
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-gray-50 text-gray-600">−</button>
                <span className="px-4 py-2 border-x border-gray-200 font-medium">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-3 py-2 hover:bg-gray-50 text-gray-600">+</button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1 btn-primary !py-3 text-base disabled:bg-gray-300 disabled:text-gray-500">
              🛒 Add to Cart
            </button>
            <button onClick={handleBuyNow} disabled={product.stock === 0} className="flex-1 btn-secondary !py-3 text-base disabled:bg-gray-400">
              ⚡ Buy Now
            </button>
            <button onClick={() => dispatch(toggleWishlist(product))} className={`px-4 py-3 border-2 rounded-lg transition-all ${isWishlisted ? 'border-red-400 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-300'}`}>
              {isWishlisted ? '❤️' : '🤍'}
            </button>
          </div>

          {/* Delivery Info */}
          <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-3">
            <div className="flex items-center gap-3">
              <span>🚚</span>
              <div>
                <p className="text-sm font-medium text-navy">{shipping === 0 ? 'FREE Delivery' : `Delivery: ${formatPrice(shipping)}`}</p>
                <p className="text-xs text-gray-500">Delivery by 3-7 business days</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span>💳</span>
              <div>
                <p className="text-sm font-medium text-navy">Pay on Delivery available</p>
                <p className="text-xs text-gray-500">UPI, Cards, Net Banking, COD</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span>↩️</span>
              <div>
                <p className="text-sm font-medium text-navy">7 Day Return Policy</p>
                <p className="text-xs text-gray-500">Easy returns for all products</p>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {product.specifications.length > 0 && (
            <div className="mb-4">
              <h3 className="font-semibold text-navy mb-2">Specifications</h3>
              <div className="bg-white border border-gray-100 rounded-lg overflow-hidden">
                {product.specifications.map((spec, i) => (
                  <div key={i} className={`flex ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                    <span className="w-1/3 px-4 py-2 text-sm text-gray-500">{spec.key}</span>
                    <span className="w-2/3 px-4 py-2 text-sm text-navy font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {product.tags.map(tag => (
              <Link key={tag} to={`/products?search=${tag}`} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded hover:bg-nexcart/10 hover:text-nexcart transition-colors">#{tag}</Link>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
        <h2 className="text-xl font-bold text-navy mb-4">Product Description</h2>
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
      </div>

      {/* AI Sentiment Summary */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100 p-6 mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🤖</span>
          <h2 className="text-lg font-bold text-navy">AI Review Summary</h2>
          <span className="badge bg-purple-100 text-purple-600">Powered by AI</span>
        </div>
        <p className="text-gray-600 mb-3">
          {sentimentSummary}% of buyers loved this product. Common praise: {product.specifications[0]?.value || 'quality'}, build quality.
          {reviews.filter(r => r.sentiment === 'negative').length > 0 && ' Some concerns about: durability, packaging.'}
        </p>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{reviews.filter(r => r.sentiment === 'positive').length}</div>
            <div className="text-xs text-gray-500">Positive 😊</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-500">{reviews.filter(r => r.sentiment === 'neutral').length}</div>
            <div className="text-xs text-gray-500">Neutral 😐</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-500">{reviews.filter(r => r.sentiment === 'negative').length}</div>
            <div className="text-xs text-gray-500">Negative 😞</div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
        <h2 className="text-xl font-bold text-navy mb-4">Customer Reviews ({reviews.length})</h2>

        {/* Add Review */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-medium text-navy mb-3">Write a Review</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-gray-600">Rating:</span>
            {[1, 2, 3, 4, 5].map(star => (
              <button key={star} onClick={() => setReviewRating(star)} className={`text-xl ${star <= reviewRating ? 'text-yellow-400' : 'text-gray-300'}`}>★</button>
            ))}
          </div>
          <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Share your experience..." className="input-field min-h-[80px] mb-3" />
          <button onClick={handleSubmitReview} className="btn-primary text-sm">Submit Review</button>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map(review => (
            <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-nexcart/10 rounded-full flex items-center justify-center">
                    <span className="text-nexcart text-xs font-bold">{review.userName.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy">{review.userName}</p>
                    <div className="flex items-center gap-1">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      <span className="text-xs text-gray-400 ml-1">{getSentimentEmoji(review.sentiment)} {review.sentiment}</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{review.createdAt}</span>
              </div>
              <p className="text-sm text-gray-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations - Customers also bought */}
      {alsoBought.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span>🤖</span>
            <h2 className="text-xl font-bold text-navy">Customers Who Bought This Also Bought</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {alsoBought.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="card p-3 hover:border-nexcart/30">
                <img src={p.images[0]} alt={p.title} className="w-full h-32 object-cover rounded-lg mb-2" />
                <h3 className="text-sm font-medium text-navy line-clamp-2 mb-1">{p.title}</h3>
                <span className="text-sm font-bold text-navy">{formatPrice(p.price)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-navy mb-4">Similar Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="card p-3 hover:border-nexcart/30">
                <img src={p.images[0]} alt={p.title} className="w-full h-32 object-cover rounded-lg mb-2" />
                <h3 className="text-sm font-medium text-navy line-clamp-2 mb-1">{p.title}</h3>
                <span className="text-sm font-bold text-navy">{formatPrice(p.price)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;

import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, toggleWishlist, addToCart, showToast, cancelOrder } from '../redux/store';
import { formatPrice, formatDate, getOrderStatusColor, getPaymentStatusColor, getRefundStatusColor } from '../utils/helpers';

// Orders Page
export const OrdersPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const orders = useSelector((s: RootState) => s.orders.orders);
  const user = useSelector((s: RootState) => s.auth.user);
  const userOrders = orders.filter(o => o.userId === (user?.id || 'u1'));

  const statusSteps = ['placed', 'confirmed', 'shipped', 'out_for_delivery', 'delivered'];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-navy mb-6">📦 My Orders</h1>
      {userOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-xl font-semibold text-navy mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-4">Start shopping to see your orders here</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {userOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Order ID</p>
                    <p className="font-bold text-navy">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="text-sm text-navy">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="font-bold text-navy">{formatPrice(order.totalAmount)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize`}>{order.orderStatus.replace(/_/g, ' ')}</span>
                  <span className={`badge ${getPaymentStatusColor(order.paymentStatus)} capitalize`}>{order.paymentStatus}</span>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-5">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
                    <img src={item.productImage} alt={item.productTitle} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="font-medium text-navy text-sm">{item.productTitle}</p>
                      <p className="text-xs text-gray-400">Seller: {item.sellerName} • Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-navy">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Order Tracking */}
              {order.orderStatus !== 'cancelled' && order.orderStatus !== 'returned' && (
                <div className="px-5 pb-4">
                  <div className="flex items-center justify-between relative">
                    <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200">
                      <div className="h-full bg-nexcart transition-all duration-500" style={{ width: `${(statusSteps.indexOf(order.orderStatus) / (statusSteps.length - 1)) * 100}%` }}></div>
                    </div>
                    {statusSteps.map((step, i) => {
                      const isCompleted = statusSteps.indexOf(order.orderStatus) >= i;
                      const isCurrent = order.orderStatus === step;
                      return (
                        <div key={step} className="relative z-10 flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isCompleted ? 'bg-nexcart text-white' : 'bg-gray-200 text-gray-400'} ${isCurrent ? 'ring-4 ring-nexcart/20' : ''}`}>
                            {isCompleted ? '✓' : i + 1}
                          </div>
                          <span className={`text-[10px] mt-1 ${isCompleted ? 'text-nexcart font-medium' : 'text-gray-400'}`}>{step.replace(/_/g, ' ')}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Courier Info */}
              {order.courierName && (
                <div className="px-5 pb-4">
                  <div className="bg-blue-50 rounded-lg p-3 text-sm">
                    <span className="text-blue-700">🚚 {order.courierName}</span>
                    {order.trackingId && <span className="text-blue-600 ml-2">Tracking: {order.trackingId}</span>}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="px-5 pb-4 flex flex-wrap gap-2">
                {(order.orderStatus === 'placed' || order.orderStatus === 'confirmed') && (
                  <button onClick={() => dispatch(cancelOrder(order.id))} className="px-4 py-2 border border-red-200 text-red-500 text-sm rounded-lg hover:bg-red-50">Cancel Order</button>
                )}
                {order.orderStatus === 'delivered' && (
                  <>
                    <button className="px-4 py-2 border border-nexcart text-nexcart text-sm rounded-lg hover:bg-nexcart/10">Return Item</button>
                    <button className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50">Download Invoice</button>
                  </>
                )}
                {order.refundStatus !== 'none' && (
                  <span className={`badge ${getRefundStatusColor(order.refundStatus)}`}>Refund: {order.refundStatus}</span>
                )}
              </div>

              {/* GST Breakdown */}
              <div className="px-5 pb-4">
                <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500">
                  <p>GST Breakdown: CGST 9% = {formatPrice(Math.round(order.gstAmount / 2))} + SGST 9% = {formatPrice(Math.round(order.gstAmount / 2))}</p>
                  {order.discount > 0 && <p>Discount: -{formatPrice(order.discount)} (Coupon: {order.couponApplied})</p>}
                  {order.shippingCharge > 0 && <p>Shipping: {formatPrice(order.shippingCharge)}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Wishlist Page
export const WishlistPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector((s: RootState) => s.wishlist.items);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-navy mb-6">❤️ My Wishlist ({wishlistItems.length})</h1>
      {wishlistItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <div className="text-6xl mb-4">💝</div>
          <h2 className="text-xl font-semibold text-navy mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-4">Save your favorite products here</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlistItems.map(p => (
            <div key={p.id} className="card group">
              <div className="relative overflow-hidden">
                <Link to={`/product/${p.id}`}>
                  <img src={p.images[0]} alt={p.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
                </Link>
                <button onClick={() => dispatch(toggleWishlist(p))} className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center text-red-500 hover:scale-110 transition-transform">❤️</button>
                {p.discount > 0 && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">{p.discount}% OFF</span>}
              </div>
              <div className="p-3">
                <Link to={`/product/${p.id}`}>
                  <h3 className="font-medium text-navy text-sm line-clamp-2 mb-1">{p.title}</h3>
                </Link>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-bold text-navy">{formatPrice(p.price)}</span>
                  {p.mrp > p.price && <span className="text-xs text-gray-400 line-through">{formatPrice(p.mrp)}</span>}
                </div>
                <button onClick={() => { dispatch(addToCart(p)); dispatch(toggleWishlist(p)); dispatch(showToast({ message: `${p.title} moved to cart!`, type: 'success' })); }} className="w-full btn-primary text-xs !py-2">Move to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Profile Page
export const ProfilePage: React.FC = () => {
  const user = useSelector((s: RootState) => s.auth.user);
  const addresses = useSelector((s: RootState) => s.addresses.addresses);

  if (!user) return <div className="text-center py-20"><Link to="/login" className="btn-primary">Login to view profile</Link></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-navy mb-6">👤 My Profile</h1>

      {/* User Info */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-nexcart/10 rounded-full flex items-center justify-center">
            <span className="text-nexcart text-2xl font-bold">{user.name.charAt(0)}</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-500">{user.phone}</p>
            <span className="badge bg-nexcart/10 text-nexcart mt-1 capitalize">{user.role}</span>
          </div>
        </div>
      </div>

      {/* Addresses */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-navy">📍 Saved Addresses</h2>
        </div>
        <div className="space-y-3">
          {addresses.map(addr => (
            <div key={addr.id} className="border border-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-navy">{addr.fullName}</span>
                {addr.isDefault && <span className="badge bg-green-100 text-green-700">Default</span>}
              </div>
              <p className="text-sm text-gray-600">{addr.addressLine1}, {addr.addressLine2 && `${addr.addressLine2}, `}{addr.city}, {addr.state} - {addr.pincode}</p>
              <p className="text-xs text-gray-400 mt-1">Phone: {addr.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

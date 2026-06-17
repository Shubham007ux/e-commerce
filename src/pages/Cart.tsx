import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, removeFromCart, updateQuantity, saveForLater, moveToCart, removeFromSaved, clearCart, showToast, addOrder, applyCoupon, removeCoupon } from '../redux/store';
import { formatPrice, calculateGST, calculateShipping, generateOrderId } from '../utils/helpers';
import { indianStates, mockCoupons } from '../data/mockData';
import { Address, Order } from '../types';

const CartPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const cartItems = useSelector((s: RootState) => s.cart.items);
  const savedItems = useSelector((s: RootState) => s.cart.savedForLater);
  const addresses = useSelector((s: RootState) => s.addresses.addresses);
  const appliedCoupon = useSelector((s: RootState) => s.coupons.appliedCoupon);
  const user = useSelector((s: RootState) => s.auth.user);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'address' | 'payment' | 'success'>('cart');
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(addresses.find(a => a.isDefault) || addresses[0] || null);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [couponCode, setCouponCode] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ fullName: '', phone: '', addressLine1: '', addressLine2: '', city: '', state: 'Maharashtra', pincode: '', isDefault: false });

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const { total: gstAmount } = calculateGST(subtotal);
  const shipping = calculateShipping(subtotal);
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'flat') discount = appliedCoupon.discountValue;
    else discount = Math.round(subtotal * appliedCoupon.discountValue / 100);
  }
  const totalAmount = subtotal + gstAmount + shipping - discount;

  const handleApplyCoupon = () => {
    const coupon = mockCoupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase() && c.isActive);
    if (coupon) {
      if (subtotal < coupon.minOrderAmount) {
        dispatch(showToast({ message: `Minimum order amount is ${formatPrice(coupon.minOrderAmount)}`, type: 'error' }));
      } else {
        dispatch(applyCoupon(coupon));
        dispatch(showToast({ message: `Coupon ${coupon.code} applied! ${coupon.description}`, type: 'success' }));
        setCouponCode('');
      }
    } else {
      dispatch(showToast({ message: 'Invalid coupon code!', type: 'error' }));
    }
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      dispatch(showToast({ message: 'Please add a delivery address', type: 'error' }));
      return;
    }
    const order: Order = {
      id: generateOrderId(),
      userId: user?.id || 'u1',
      items: cartItems.map(item => ({
        productId: item.product.id,
        productTitle: item.product.title,
        productImage: item.product.images[0],
        quantity: item.quantity,
        price: item.product.price,
        sellerId: item.product.sellerId,
        sellerName: item.product.sellerName,
      })),
      shippingAddress: selectedAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      orderStatus: 'placed',
      couponApplied: appliedCoupon?.code || '',
      totalAmount,
      subtotal,
      gstAmount,
      shippingCharge: shipping,
      discount,
      courierName: '',
      trackingId: '',
      invoiceUrl: '',
      refundStatus: 'none',
      createdAt: new Date().toISOString(),
      deliveredAt: '',
    };
    dispatch(addOrder(order));
    dispatch(clearCart());
    dispatch(removeCoupon());
    setCheckoutStep('success');
    dispatch(showToast({ message: `Order ${order.id} placed successfully! 🎉`, type: 'success' }));
  };

  const handleAddAddress = () => {
    const newAddress: Address = {
      id: 'a_' + Date.now(),
      ...addressForm,
    };
    dispatch({ type: 'addresses/addAddress', payload: newAddress });
    setSelectedAddress(newAddress);
    setShowAddressForm(false);
    setAddressForm({ fullName: '', phone: '', addressLine1: '', addressLine2: '', city: '', state: 'Maharashtra', pincode: '', isDefault: false });
  };

  if (checkoutStep === 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center animate-slide-up">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">✅</span>
        </div>
        <h1 className="text-2xl font-bold text-navy mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-6">Your order has been confirmed and will be shipped soon.</p>
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
          <p className="text-sm text-gray-500">Order ID</p>
          <p className="text-xl font-bold text-nexcart mb-2">NX{Math.floor(1000 + Math.random() * 9000)}</p>
          <p className="text-sm text-gray-500">Estimated Delivery</p>
          <p className="font-medium text-navy">3-7 Business Days</p>
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/orders')} className="btn-primary">View Orders</button>
          <button onClick={() => navigate('/products')} className="btn-outline">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Checkout Steps */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {['Cart', 'Address', 'Payment'].map((step, i) => {
          const stepKeys = ['cart', 'address', 'payment'];
          const isActive = stepKeys.indexOf(checkoutStep) >= i;
          return (
            <React.Fragment key={step}>
              <div className={`flex items-center gap-2 ${isActive ? 'text-nexcart' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isActive ? 'bg-nexcart text-white' : 'bg-gray-200 text-gray-500'}`}>{i + 1}</div>
                <span className="text-sm font-medium hidden sm:block">{step}</span>
              </div>
              {i < 2 && <div className={`w-12 h-0.5 ${stepKeys.indexOf(checkoutStep) > i ? 'bg-nexcart' : 'bg-gray-200'}`}></div>}
            </React.Fragment>
          );
        })}
      </div>

      {checkoutStep === 'cart' && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl font-bold text-navy mb-4">Shopping Cart ({cartItems.length} items)</h1>
            {cartItems.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
                <div className="text-6xl mb-4">🛒</div>
                <h2 className="text-xl font-semibold text-navy mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-4">Add some products to get started</p>
                <Link to="/products" className="btn-primary">Browse Products</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map(item => (
                  <div key={item.product.id} className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4">
                    <Link to={`/product/${item.product.id}`} className="w-24 h-24 shrink-0 rounded-lg overflow-hidden">
                      <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.id}`} className="font-medium text-navy hover:text-nexcart line-clamp-1">{item.product.title}</Link>
                      <p className="text-xs text-gray-400 mt-0.5">Sold by {item.product.sellerName}</p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="font-bold text-navy">{formatPrice(item.product.price)}</span>
                        {item.product.mrp > item.product.price && <span className="text-xs text-gray-400 line-through">{formatPrice(item.product.mrp)}</span>}
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity - 1 }))} className="px-3 py-1 hover:bg-gray-50 text-sm">−</button>
                          <span className="px-3 py-1 border-x border-gray-200 text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity + 1 }))} className="px-3 py-1 hover:bg-gray-50 text-sm">+</button>
                        </div>
                        <button onClick={() => dispatch(saveForLater(item.product.id))} className="text-xs text-nexcart hover:underline">Save for Later</button>
                        <button onClick={() => dispatch(removeFromCart(item.product.id))} className="text-xs text-red-500 hover:underline">Remove</button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-navy">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Saved for Later */}
            {savedItems.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-bold text-navy mb-4">Saved for Later ({savedItems.length})</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {savedItems.map(item => (
                    <div key={item.product.id} className="card p-3">
                      <img src={item.product.images[0]} alt={item.product.title} className="w-full h-24 object-cover rounded-lg mb-2" />
                      <h3 className="text-sm font-medium text-navy line-clamp-2 mb-1">{item.product.title}</h3>
                      <span className="text-sm font-bold text-navy">{formatPrice(item.product.price)}</span>
                      <div className="flex gap-1 mt-2">
                        <button onClick={() => dispatch(moveToCart(item.product.id))} className="flex-1 text-xs bg-nexcart text-white py-1.5 rounded hover:bg-nexcart-dark">Move to Cart</button>
                        <button onClick={() => dispatch(removeFromSaved(item.product.id))} className="text-xs text-red-500 px-2 py-1.5 border border-red-200 rounded hover:bg-red-50">✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-20">
              <h3 className="font-bold text-navy mb-4">Order Summary</h3>

              {/* Coupon */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-50 px-3 py-2 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-green-700">{appliedCoupon.code}</p>
                      <p className="text-xs text-green-600">{appliedCoupon.description}</p>
                    </div>
                    <button onClick={() => dispatch(removeCoupon())} className="text-red-500 text-xs hover:underline">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input value={couponCode} onChange={e => setCouponCode(e.target.value)} placeholder="Enter coupon code" className="input-field text-sm !py-2" />
                    <button onClick={handleApplyCoupon} className="px-4 py-2 bg-nexcart text-white text-sm rounded-lg hover:bg-nexcart-dark transition-colors">Apply</button>
                  </div>
                )}
                <div className="flex flex-wrap gap-1 mt-2">
                  {mockCoupons.map(c => (
                    <button key={c.code} onClick={() => { setCouponCode(c.code); }} className="px-2 py-1 bg-gray-50 text-xs text-gray-600 rounded hover:bg-nexcart/10 hover:text-nexcart">{c.code}</button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal ({cartItems.length} items)</span><span className="font-medium">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">GST (CGST 9% + SGST 9%)</span><span className="font-medium">{formatPrice(gstAmount)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                {discount > 0 && <div className="flex justify-between"><span className="text-gray-500">Discount</span><span className="font-medium text-green-600">-{formatPrice(discount)}</span></div>}
                <div className="border-t border-gray-100 pt-2 flex justify-between">
                  <span className="font-bold text-navy">Total</span>
                  <span className="font-bold text-navy text-lg">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <button onClick={() => cartItems.length > 0 && setCheckoutStep('address')} disabled={cartItems.length === 0} className="w-full btn-primary !py-3 mt-4 text-base disabled:bg-gray-300 disabled:text-gray-500">
                Proceed to Checkout
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">🔒 Safe and Secure Payments</p>
            </div>
          </div>
        </div>
      )}

      {checkoutStep === 'address' && (
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-navy mb-4">Select Delivery Address</h2>
          <div className="space-y-3 mb-4">
            {addresses.map(addr => (
              <div key={addr.id} onClick={() => setSelectedAddress(addr)} className={`bg-white rounded-xl border-2 p-4 cursor-pointer transition-all ${selectedAddress?.id === addr.id ? 'border-nexcart bg-nexcart/5' : 'border-gray-100 hover:border-gray-200'}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 mt-0.5 rounded-full border-2 flex items-center justify-center ${selectedAddress?.id === addr.id ? 'border-nexcart' : 'border-gray-300'}`}>
                    {selectedAddress?.id === addr.id && <div className="w-2.5 h-2.5 bg-nexcart rounded-full"></div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-navy">{addr.fullName}</span>
                      {addr.isDefault && <span className="badge bg-nexcart/10 text-nexcart text-xs">Default</span>}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{addr.addressLine1}, {addr.addressLine2 && `${addr.addressLine2}, `}{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="text-xs text-gray-400 mt-1">Phone: {addr.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => setShowAddressForm(!showAddressForm)} className="flex items-center gap-2 text-nexcart font-medium text-sm mb-4 hover:underline">
            <span className="text-lg">+</span> Add New Address
          </button>

          {showAddressForm && (
            <div className="bg-white rounded-xl border border-gray-100 p-5 mb-4">
              <h3 className="font-medium text-navy mb-4">Add New Address</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1"><label className="block text-xs text-gray-500 mb-1">Full Name</label><input value={addressForm.fullName} onChange={e => setAddressForm({ ...addressForm, fullName: e.target.value })} className="input-field text-sm" /></div>
                <div className="col-span-2 sm:col-span-1"><label className="block text-xs text-gray-500 mb-1">Phone</label><input value={addressForm.phone} onChange={e => setAddressForm({ ...addressForm, phone: e.target.value })} className="input-field text-sm" placeholder="+91" /></div>
                <div className="col-span-2"><label className="block text-xs text-gray-500 mb-1">Address Line 1</label><input value={addressForm.addressLine1} onChange={e => setAddressForm({ ...addressForm, addressLine1: e.target.value })} className="input-field text-sm" /></div>
                <div className="col-span-2"><label className="block text-xs text-gray-500 mb-1">Address Line 2</label><input value={addressForm.addressLine2} onChange={e => setAddressForm({ ...addressForm, addressLine2: e.target.value })} className="input-field text-sm" /></div>
                <div><label className="block text-xs text-gray-500 mb-1">City</label><input value={addressForm.city} onChange={e => setAddressForm({ ...addressForm, city: e.target.value })} className="input-field text-sm" /></div>
                <div><label className="block text-xs text-gray-500 mb-1">State</label><select value={addressForm.state} onChange={e => setAddressForm({ ...addressForm, state: e.target.value })} className="input-field text-sm">{indianStates.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                <div><label className="block text-xs text-gray-500 mb-1">Pincode</label><input value={addressForm.pincode} onChange={e => setAddressForm({ ...addressForm, pincode: e.target.value })} className="input-field text-sm" /></div>
                <label className="col-span-2 flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={addressForm.isDefault} onChange={e => setAddressForm({ ...addressForm, isDefault: e.target.checked })} className="w-4 h-4 rounded" /><span className="text-sm text-gray-600">Set as default address</span></label>
              </div>
              <button onClick={handleAddAddress} className="btn-primary mt-4 text-sm">Save Address</button>
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => setCheckoutStep('cart')} className="btn-outline">← Back to Cart</button>
            <button onClick={() => selectedAddress && setCheckoutStep('payment')} disabled={!selectedAddress} className="btn-primary">Continue to Payment →</button>
          </div>
        </div>
      )}

      {checkoutStep === 'payment' && (
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-navy mb-4">Choose Payment Method</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              {[
                { id: 'razorpay', label: 'Razorpay', desc: 'UPI, Cards, Net Banking, Wallets', icon: '💳' },
                { id: 'stripe', label: 'Stripe', desc: 'International Cards', icon: '🌍' },
                { id: 'upi', label: 'UPI QR Code', desc: 'Pay using any UPI app', icon: '📱' },
                { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: '💵' },
              ].map(method => (
                <div key={method.id} onClick={() => setPaymentMethod(method.id)} className={`bg-white rounded-xl border-2 p-4 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-nexcart bg-nexcart/5' : 'border-gray-100 hover:border-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-nexcart' : 'border-gray-300'}`}>
                      {paymentMethod === method.id && <div className="w-2.5 h-2.5 bg-nexcart rounded-full"></div>}
                    </div>
                    <span className="text-xl">{method.icon}</span>
                    <div>
                      <p className="font-medium text-navy">{method.label}</p>
                      <p className="text-xs text-gray-500">{method.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-5 h-fit">
              <h3 className="font-bold text-navy mb-3">Payment Summary</h3>
              <div className="text-sm text-gray-500 mb-3">
                <p>Delivering to: <span className="text-navy font-medium">{selectedAddress?.fullName}</span></p>
                <p>{selectedAddress?.addressLine1}, {selectedAddress?.city}, {selectedAddress?.state} - {selectedAddress?.pincode}</p>
              </div>
              <div className="space-y-2 text-sm border-t border-gray-100 pt-3">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">GST (18%)</span><span>{formatPrice(gstAmount)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                {discount > 0 && <div className="flex justify-between"><span className="text-gray-500">Discount</span><span className="text-green-600">-{formatPrice(discount)}</span></div>}
                <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-navy">
                  <span>Total</span><span className="text-lg">{formatPrice(totalAmount)}</span>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={() => setCheckoutStep('address')} className="btn-outline text-sm">← Back</button>
                <button onClick={handlePlaceOrder} className="flex-1 btn-primary !py-3">Place Order • {formatPrice(totalAmount)}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;

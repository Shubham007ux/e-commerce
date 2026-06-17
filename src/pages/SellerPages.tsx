import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, showToast, addProduct, updateProduct, deleteProduct, updateOrderStatus } from '../redux/store';
import { formatPrice, formatDate, getOrderStatusColor } from '../utils/helpers';
import { mockSellers, revenueData } from '../data/mockData';
import { Product } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Seller Layout
export const SellerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const user = useSelector((s: RootState) => s.auth.user);

  if (!user) return <div className="text-center py-20"><Link to="/login" className="btn-primary">Login as Seller</Link></div>;

  const links = [
    { path: '/seller', label: 'Dashboard', icon: '📊' },
    { path: '/seller/products', label: 'Products', icon: '📦' },
    { path: '/seller/inventory', label: 'Inventory', icon: '📋' },
    { path: '/seller/orders', label: 'Orders', icon: '🛒' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-60 bg-white border-r border-gray-100 shrink-0 hidden md:block">
        <div className="p-4 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-nexcart rounded-lg flex items-center justify-center"><span className="text-white font-bold">N</span></div>
            <div>
              <span className="text-sm font-bold text-navy">NexCart</span>
              <p className="text-[10px] text-gray-400">Seller Panel</p>
            </div>
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {links.map(link => (
            <Link key={link.path} to={link.path} className={location.pathname === link.path ? 'sidebar-link-active' : 'sidebar-link'}>
              <span>{link.icon}</span> {link.label}
            </Link>
          ))}
          <Link to="/" className="sidebar-link"><span>🏠</span> Back to Store</Link>
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-2 mb-4 overflow-x-auto scrollbar-hide">
          {links.map(link => (
            <Link key={link.path} to={link.path} className={`shrink-0 px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === link.path ? 'bg-nexcart text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
              {link.icon} {link.label}
            </Link>
          ))}
        </div>
        {children}
      </main>
    </div>
  );
};

// Seller Dashboard
export const SellerDashboard: React.FC = () => {
  const products = useSelector((s: RootState) => s.products.items);
  const orders = useSelector((s: RootState) => s.orders.orders);
  const seller = mockSellers[0];
  const sellerProducts = products.filter(p => p.sellerId === 's1');
  const sellerOrders = orders.filter(o => o.items.some(i => i.sellerId === 's1'));
  const totalRevenue = sellerOrders.reduce((sum, o) => sum + o.items.filter(i => i.sellerId === 's1').reduce((s, i) => s + i.price * i.quantity, 0), 0);
  const lowStock = sellerProducts.filter(p => p.stock < 10);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy">Seller Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, {seller.shopName}!</p>
        </div>
        <span className="badge bg-green-100 text-green-700">✅ Approved Seller</span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: '💰', color: 'bg-green-50 text-green-600' },
          { label: 'Total Orders', value: sellerOrders.length.toString(), icon: '🛒', color: 'bg-blue-50 text-blue-600' },
          { label: 'Total Products', value: sellerProducts.length.toString(), icon: '📦', color: 'bg-purple-50 text-purple-600' },
          { label: 'Low Stock Items', value: lowStock.length.toString(), icon: '⚠️', color: 'bg-orange-50 text-orange-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <span className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${stat.color}`}>{stat.icon}</span>
            </div>
            <p className="text-2xl font-bold text-navy">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <h2 className="font-bold text-navy mb-4">Revenue Analytics</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000)}k`} />
            <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']} />
            <Bar dataKey="revenue" fill="#FF6B35" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Top Selling Products */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="font-bold text-navy mb-4">Top Selling Products</h2>
          <div className="space-y-3">
            {sellerProducts.sort((a, b) => b.numReviews - a.numReviews).slice(0, 5).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-sm font-bold text-gray-400 w-6">#{i + 1}</span>
                <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy truncate">{p.title}</p>
                  <p className="text-xs text-gray-400">{p.numReviews.toLocaleString('en-IN')} sold</p>
                </div>
                <span className="text-sm font-bold text-navy">{formatPrice(p.price)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="font-bold text-navy mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {sellerOrders.slice(0, 5).map(order => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-navy">#{order.id}</p>
                  <p className="text-xs text-gray-400">{formatDate(order.createdAt)}</p>
                </div>
                <span className={`badge ${getOrderStatusColor(order.orderStatus)} text-xs capitalize`}>{order.orderStatus.replace(/_/g, ' ')}</span>
                <span className="text-sm font-bold text-navy">{formatPrice(order.totalAmount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-xl p-5">
          <h2 className="font-bold text-orange-700 mb-3">⚠️ Low Stock Alert</h2>
          <div className="space-y-2">
            {lowStock.map(p => (
              <div key={p.id} className="flex items-center justify-between bg-white rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt="" className="w-8 h-8 rounded object-cover" />
                  <span className="text-sm font-medium text-navy">{p.title}</span>
                </div>
                <span className="text-sm font-bold text-red-500">{p.stock === 0 ? 'Out of Stock!' : `${p.stock} left`}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Seller Products Management
export const SellerProducts: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((s: RootState) => s.products.items);
  const sellerProducts = products.filter(p => p.sellerId === 's1');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState({ title: '', description: '', price: '', mrp: '', category: 'Electronics', subcategory: '', stock: '', sku: '', tags: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    const mrp = Number(form.mrp);
    const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
    const product: Product = {
      id: editingProduct?.id || 'p_' + Date.now(),
      title: form.title,
      description: form.description,
      price, mrp, discount,
      category: form.category,
      subcategory: form.subcategory,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'],
      stock: Number(form.stock),
      sku: form.sku,
      sellerId: 's1',
      sellerName: 'Raj Electronics',
      ratings: editingProduct?.ratings || 0,
      numReviews: editingProduct?.numReviews || 0,
      isApproved: editingProduct?.isApproved || false,
      isFeatured: false,
      tags: form.tags.split(',').map(t => t.trim()),
      specifications: [],
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
    };
    if (editingProduct) {
      dispatch(updateProduct(product));
      dispatch(showToast({ message: 'Product updated!', type: 'success' }));
    } else {
      dispatch(addProduct(product));
      dispatch(showToast({ message: 'Product added! Pending admin approval.', type: 'info' }));
    }
    setShowForm(false);
    setEditingProduct(null);
    setForm({ title: '', description: '', price: '', mrp: '', category: 'Electronics', subcategory: '', stock: '', sku: '', tags: '' });
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      title: product.title, description: product.description, price: product.price.toString(),
      mrp: product.mrp.toString(), category: product.category, subcategory: product.subcategory,
      stock: product.stock.toString(), sku: product.sku, tags: product.tags.join(', ')
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-navy">Product Management</h1>
        <button onClick={() => { setShowForm(!showForm); setEditingProduct(null); setForm({ title: '', description: '', price: '', mrp: '', category: 'Electronics', subcategory: '', stock: '', sku: '', tags: '' }); }} className="btn-primary text-sm">
          + Add Product
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
          <h2 className="font-bold text-navy mb-4">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-600 mb-1">Product Name</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="input-field" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">SKU</label><input value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} required className="input-field" /></div>
            <div className="md:col-span-2"><label className="block text-sm text-gray-600 mb-1">Description</label><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required className="input-field min-h-[80px]" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">MRP (₹)</label><input type="number" value={form.mrp} onChange={e => setForm({ ...form, mrp: e.target.value })} required className="input-field" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Selling Price (₹)</label><input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required className="input-field" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-field"><option>Electronics</option><option>Fashion</option><option>Home & Kitchen</option><option>Sports</option><option>Books</option><option>Beauty</option></select></div>
            <div><label className="block text-sm text-gray-600 mb-1">Subcategory</label><input value={form.subcategory} onChange={e => setForm({ ...form, subcategory: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Stock Quantity</label><input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required className="input-field" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Tags (comma separated)</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="input-field" placeholder="wireless, bluetooth, earphones" /></div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="btn-primary">{editingProduct ? 'Update Product' : 'Add Product'}</button>
              <button type="button" onClick={() => { setShowForm(false); setEditingProduct(null); }} className="btn-outline">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Product</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Stock</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sellerProducts.map(p => (
                <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-medium text-navy line-clamp-1">{p.title}</p>
                        <p className="text-xs text-gray-400">{p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-bold text-navy">{formatPrice(p.price)}</p>
                    <p className="text-xs text-gray-400 line-through">{formatPrice(p.mrp)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${p.stock === 0 ? 'text-red-500' : p.stock < 10 ? 'text-orange-500' : 'text-green-600'}`}>
                      {p.stock === 0 ? 'Out of Stock' : p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${p.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {p.isApproved ? 'Active' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(p)} className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100">Edit</button>
                      <button onClick={() => { dispatch(deleteProduct(p.id)); dispatch(showToast({ message: 'Product deleted', type: 'info' })); }} className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Seller Inventory
export const SellerInventory: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((s: RootState) => s.products.items);
  const sellerProducts = products.filter(p => p.sellerId === 's1');
  const [stockUpdates, setStockUpdates] = useState<Record<string, number>>({});

  const handleStockUpdate = (productId: string) => {
    const newStock = stockUpdates[productId];
    if (newStock !== undefined) {
      const product = products.find(p => p.id === productId);
      if (product) {
        dispatch(updateProduct({ ...product, stock: newStock }));
        dispatch(showToast({ message: 'Stock updated!', type: 'success' }));
        setStockUpdates(prev => { const next = { ...prev }; delete next[productId]; return next; });
      }
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">📋 Inventory Management</h1>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Product</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">SKU</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Current Stock</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Update Stock</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {sellerProducts.map(p => (
                <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <img src={p.images[0]} alt="" className="w-8 h-8 rounded object-cover" />
                      <span className="text-sm font-medium text-navy">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.sku}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-bold ${p.stock === 0 ? 'text-red-500' : p.stock < 10 ? 'text-orange-500' : 'text-green-600'}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <input type="number" min="0" value={stockUpdates[p.id] ?? ''} onChange={e => setStockUpdates({ ...stockUpdates, [p.id]: Number(e.target.value) })} placeholder="New stock" className="w-24 px-2 py-1 border border-gray-200 rounded text-sm" />
                      <button onClick={() => handleStockUpdate(p.id)} className="px-3 py-1 bg-nexcart text-white text-xs rounded hover:bg-nexcart-dark">Update</button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {p.stock === 0 ? <span className="badge bg-red-100 text-red-700">Out of Stock</span> :
                     p.stock < 10 ? <span className="badge bg-orange-100 text-orange-700">⚠️ Low Stock</span> :
                     <span className="badge bg-green-100 text-green-700">In Stock</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Seller Orders
export const SellerOrders: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const orders = useSelector((s: RootState) => s.orders.orders);
  const sellerOrders = orders.filter(o => o.items.some(i => i.sellerId === 's1'));
  const [courierForm, setCourierForm] = useState<Record<string, { courier: string; tracking: string }>>({});

  const handleDispatch = (orderId: string) => {
    const form = courierForm[orderId];
    if (form?.courier && form?.tracking) {
      dispatch(updateOrderStatus({ id: orderId, status: 'shipped', courierName: form.courier, trackingId: form.tracking }));
      dispatch(showToast({ message: `Order ${orderId} dispatched!`, type: 'success' }));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">🛒 Order Management</h1>
      <div className="space-y-4">
        {sellerOrders.map(order => (
          <div key={order.id} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <span className="font-bold text-navy">#{order.id}</span>
                <span className="text-sm text-gray-400 ml-2">{formatDate(order.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize`}>{order.orderStatus.replace(/_/g, ' ')}</span>
                <span className="font-bold text-navy">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>

            {/* Order Items */}
            {order.items.filter(i => i.sellerId === 's1').map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <img src={item.productImage} alt="" className="w-10 h-10 rounded object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-navy">{item.productTitle}</p>
                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}

            {/* Buyer Info */}
            <div className="mt-3 text-sm text-gray-500">
              <p>👤 {order.shippingAddress.fullName} • {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
            </div>

            {/* Actions */}
            <div className="mt-3 flex flex-wrap gap-2">
              {order.orderStatus === 'placed' && (
                <button onClick={() => dispatch(updateOrderStatus({ id: order.id, status: 'confirmed' }))} className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600">✓ Accept Order</button>
              )}
              {order.orderStatus === 'confirmed' && (
                <div className="flex flex-wrap gap-2 items-center">
                  <input placeholder="Courier name" value={courierForm[order.id]?.courier || ''} onChange={e => setCourierForm({ ...courierForm, [order.id]: { ...courierForm[order.id], courier: e.target.value, tracking: courierForm[order.id]?.tracking || '' } })} className="px-2 py-1 border border-gray-200 rounded text-xs w-28" />
                  <input placeholder="Tracking ID" value={courierForm[order.id]?.tracking || ''} onChange={e => setCourierForm({ ...courierForm, [order.id]: { ...courierForm[order.id], tracking: e.target.value, courier: courierForm[order.id]?.courier || '' } })} className="px-2 py-1 border border-gray-200 rounded text-xs w-32" />
                  <button onClick={() => handleDispatch(order.id)} className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600">🚚 Dispatch</button>
                </div>
              )}
              {order.orderStatus === 'shipped' && (
                <button onClick={() => dispatch(updateOrderStatus({ id: order.id, status: 'out_for_delivery' }))} className="px-3 py-1.5 bg-orange-500 text-white text-xs rounded-lg">Out for Delivery</button>
              )}
              {order.orderStatus === 'out_for_delivery' && (
                <button onClick={() => dispatch(updateOrderStatus({ id: order.id, status: 'delivered' }))} className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg">✓ Mark Delivered</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

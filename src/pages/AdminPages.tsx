import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch, showToast, updateProduct, deleteProduct, updateRefundStatus } from '../redux/store';
import { formatPrice, formatDate, getOrderStatusColor, getPaymentStatusColor, getRefundStatusColor } from '../utils/helpers';
import { mockUsers, mockSellers, revenueData, categoryData, userGrowthData } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#FF6B35', '#1A1A2E', '#16213E', '#0F3460', '#4A90D9', '#7B68EE'];

// Admin Layout
export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const user = useSelector((s: RootState) => s.auth.user);

  if (!user || user.role !== 'admin') return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4">🔒</div>
      <h2 className="text-2xl font-bold text-navy mb-2">Admin Access Required</h2>
      <p className="text-gray-500 mb-4">Login with admin credentials to access this panel</p>
      <Link to="/login" className="btn-primary">Login as Admin</Link>
    </div>
  );

  const links = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/users', label: 'Users', icon: '👥' },
    { path: '/admin/sellers', label: 'Sellers', icon: '🏪' },
    { path: '/admin/products', label: 'Products', icon: '📦' },
    { path: '/admin/orders', label: 'Orders', icon: '🛒' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-60 bg-navy shrink-0 hidden md:block">
        <div className="p-4 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-nexcart rounded-lg flex items-center justify-center"><span className="text-white font-bold">N</span></div>
            <div>
              <span className="text-sm font-bold text-white">NexCart</span>
              <p className="text-[10px] text-gray-400">Admin Panel</p>
            </div>
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {links.map(link => (
            <Link key={link.path} to={link.path} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${location.pathname === link.path ? 'bg-nexcart text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
              <span>{link.icon}</span> {link.label}
            </Link>
          ))}
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white"><span>🏠</span> Back to Store</Link>
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-6 overflow-auto">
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

// Admin Dashboard
export const AdminDashboard: React.FC = () => {
  const products = useSelector((s: RootState) => s.products.items);
  const orders = useSelector((s: RootState) => s.orders.orders);
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingApprovals = products.filter(p => !p.isApproved).length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy">Admin Dashboard</h1>
        <p className="text-sm text-gray-500">Platform overview and analytics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: '💰', change: '+12.5%' },
          { label: 'Total Orders', value: orders.length.toString(), icon: '🛒', change: '+8.3%' },
          { label: 'Total Users', value: mockUsers.length.toString(), icon: '👥', change: '+15.2%' },
          { label: 'Pending Approvals', value: pendingApprovals.toString(), icon: '⏳', change: '' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <p className="text-2xl font-bold text-navy">{stat.value}</p>
            {stat.change && <p className="text-xs text-green-500 mt-1">{stat.change} from last month</p>}
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="font-bold text-navy mb-4">Revenue Analytics (Monthly)</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000)}k`} />
              <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#FF6B35" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="font-bold text-navy mb-4">User Growth</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#1A1A2E" strokeWidth={2} dot={{ r: 4, fill: '#FF6B35' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Performance */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="font-bold text-navy mb-4">Category Performance</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}>
                {categoryData.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="md:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="font-bold text-navy mb-4">Top Selling Products</h2>
          <div className="space-y-3">
            {products.sort((a, b) => b.numReviews - a.numReviews).slice(0, 6).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-sm font-bold text-gray-400 w-6">#{i + 1}</span>
                <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy truncate">{p.title}</p>
                  <p className="text-xs text-gray-400">{p.category} • {p.sellerName}</p>
                </div>
                <span className="text-sm font-bold text-navy">{formatPrice(p.price)}</span>
                <span className="text-xs text-gray-400">{p.numReviews.toLocaleString('en-IN')} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Users
export const AdminUsers: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = mockUsers.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
  const [bannedUsers, setBannedUsers] = useState<string[]>([]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">👥 User Management</h1>
      <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users by name or email..." className="input-field max-w-md" />
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Phone</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id} className="border-t border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-nexcart/10 rounded-full flex items-center justify-center"><span className="text-nexcart text-xs font-bold">{u.name.charAt(0)}</span></div>
                      <div><p className="text-sm font-medium text-navy">{u.name}</p><p className="text-xs text-gray-400">{u.email}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{u.phone}</td>
                  <td className="px-4 py-3"><span className="badge bg-nexcart/10 text-nexcart capitalize">{u.role}</span></td>
                  <td className="px-4 py-3">
                    <span className={`badge ${bannedUsers.includes(u.id) ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {bannedUsers.includes(u.id) ? 'Banned' : 'Active'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setBannedUsers(prev => prev.includes(u.id) ? prev.filter(id => id !== u.id) : [...prev, u.id])} className={`px-3 py-1 text-xs rounded ${bannedUsers.includes(u.id) ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}>
                      {bannedUsers.includes(u.id) ? 'Unban' : 'Ban'}
                    </button>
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

// Admin Sellers
export const AdminSellers: React.FC = () => {
  const [sellerStatus, setSellerStatus] = useState<Record<string, 'approved' | 'rejected' | 'pending'>>(() => {
    const initial: Record<string, string> = {};
    mockSellers.forEach(s => { initial[s.id] = s.isApproved ? 'approved' : 'pending'; });
    return initial as Record<string, 'approved' | 'rejected' | 'pending'>;
  });
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">🏪 Seller Management</h1>
      <div className="space-y-4">
        {mockSellers.map(seller => (
          <div key={seller.id} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-bold text-navy text-lg">{seller.shopName}</h3>
                <p className="text-sm text-gray-500">Owner: {seller.ownerName} • {seller.city}</p>
                <p className="text-sm text-gray-400">GSTIN: {seller.gstin}</p>
                <p className="text-sm text-gray-400">Bank: {seller.bankDetails.bankName} • A/C: {seller.bankDetails.accountNo}</p>
                <p className="text-sm text-gray-400">Total Revenue: {formatPrice(seller.totalRevenue)}</p>
                <p className="text-xs text-gray-400 mt-1">Joined: {formatDate(seller.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${sellerStatus[seller.id] === 'approved' ? 'bg-green-100 text-green-700' : sellerStatus[seller.id] === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {sellerStatus[seller.id] === 'approved' ? '✅ Approved' : sellerStatus[seller.id] === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                </span>
                {sellerStatus[seller.id] !== 'approved' && (
                  <button onClick={() => { setSellerStatus({ ...sellerStatus, [seller.id]: 'approved' }); dispatch(showToast({ message: `${seller.shopName} approved!`, type: 'success' })); }} className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600">Approve</button>
                )}
                {sellerStatus[seller.id] !== 'rejected' && (
                  <button onClick={() => { setSellerStatus({ ...sellerStatus, [seller.id]: 'rejected' }); dispatch(showToast({ message: `${seller.shopName} rejected`, type: 'info' })); }} className="px-3 py-1.5 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600">Reject</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Admin Products
export const AdminProducts: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((s: RootState) => s.products.items);
  const [filter, setFilter] = useState('all');
  const [featured, setFeatured] = useState<string[]>(products.filter(p => p.isFeatured).map(p => p.id));

  const filtered = filter === 'all' ? products : filter === 'pending' ? products.filter(p => !p.isApproved) : filter === 'featured' ? products.filter(p => p.isFeatured) : products;

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">📦 Product Management</h1>
      <div className="flex gap-2 mb-4">
        {['all', 'pending', 'featured'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-medium ${filter === f ? 'bg-nexcart text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {f === 'all' ? 'All Products' : f === 'pending' ? '⏳ Pending Approval' : '⭐ Featured'}
          </button>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Product</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Seller</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Stock</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 20).map(p => (
                <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <img src={p.images[0]} alt="" className="w-10 h-10 rounded object-cover" />
                      <div><p className="text-sm font-medium text-navy line-clamp-1">{p.title}</p><p className="text-xs text-gray-400">{p.category}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.sellerName}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-bold text-navy">{formatPrice(p.price)}</p>
                    <p className="text-xs text-green-600">{p.discount}% off</p>
                  </td>
                  <td className="px-4 py-3"><span className={`text-sm font-medium ${p.stock === 0 ? 'text-red-500' : p.stock < 10 ? 'text-orange-500' : 'text-green-600'}`}>{p.stock}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {!p.isApproved && <span className="badge bg-yellow-100 text-yellow-700">Pending</span>}
                      {p.isApproved && <span className="badge bg-green-100 text-green-700">Approved</span>}
                      {featured.includes(p.id) && <span className="badge bg-nexcart/10 text-nexcart">Featured</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {!p.isApproved && <button onClick={() => { dispatch(updateProduct({ ...p, isApproved: true })); dispatch(showToast({ message: 'Product approved!', type: 'success' })); }} className="px-2 py-1 text-xs bg-green-50 text-green-600 rounded hover:bg-green-100">Approve</button>}
                      <button onClick={() => { setFeatured(prev => prev.includes(p.id) ? prev.filter(id => id !== p.id) : [...prev, p.id]); dispatch(showToast({ message: featured.includes(p.id) ? 'Removed from featured' : 'Added to featured', type: 'info' })); }} className="px-2 py-1 text-xs bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100">{featured.includes(p.id) ? 'Unfeature' : 'Feature'}</button>
                      <button onClick={() => { dispatch(deleteProduct(p.id)); dispatch(showToast({ message: 'Product removed', type: 'info' })); }} className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100">Remove</button>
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

// Admin Orders
export const AdminOrders: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const orders = useSelector((s: RootState) => s.orders.orders);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? orders : orders.filter(o => o.orderStatus === filter);

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">🛒 Order Management</h1>
      <div className="flex flex-wrap gap-2 mb-4">
        {['all', 'placed', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize ${filter === f ? 'bg-nexcart text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {f === 'all' ? 'All' : f.replace(/_/g, ' ')}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {filtered.map(order => (
          <div key={order.id} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-4">
                <div><p className="text-xs text-gray-400">Order ID</p><p className="font-bold text-navy">#{order.id}</p></div>
                <div><p className="text-xs text-gray-400">Customer</p><p className="text-sm text-navy">{order.shippingAddress.fullName}</p></div>
                <div><p className="text-xs text-gray-400">Date</p><p className="text-sm text-navy">{formatDate(order.createdAt)}</p></div>
                <div><p className="text-xs text-gray-400">Amount</p><p className="font-bold text-navy">{formatPrice(order.totalAmount)}</p></div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${getOrderStatusColor(order.orderStatus)} capitalize text-xs`}>{order.orderStatus.replace(/_/g, ' ')}</span>
                <span className={`badge ${getPaymentStatusColor(order.paymentStatus)} capitalize text-xs`}>{order.paymentStatus}</span>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2 mb-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <img src={item.productImage} alt="" className="w-8 h-8 rounded object-cover" />
                  <span className="text-gray-600 flex-1">{item.productTitle} × {item.quantity}</span>
                  <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  <span className="text-xs text-gray-400">({item.sellerName})</span>
                </div>
              ))}
            </div>

            {/* Address */}
            <p className="text-xs text-gray-400 mb-3">
              📍 {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
            </p>

            {/* GST Info */}
            <div className="text-xs text-gray-400 bg-gray-50 rounded-lg p-2 mb-3">
              CGST 9%: {formatPrice(Math.round(order.gstAmount / 2))} + SGST 9%: {formatPrice(Math.round(order.gstAmount / 2))} = GST: {formatPrice(order.gstAmount)}
              {order.discount > 0 && ` • Discount: -${formatPrice(order.discount)}`}
            </div>

            {/* Refund Actions */}
            {order.refundStatus !== 'none' && (
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-gray-600">Refund Status:</span>
                <span className={`badge ${getRefundStatusColor(order.refundStatus)}`}>{order.refundStatus}</span>
                {order.refundStatus === 'pending' && (
                  <button onClick={() => dispatch(updateRefundStatus({ id: order.id, status: 'processing' }))} className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">Process Refund</button>
                )}
                {order.refundStatus === 'processing' && (
                  <button onClick={() => dispatch(updateRefundStatus({ id: order.id, status: 'refunded' }))} className="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600">Mark Refunded</button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

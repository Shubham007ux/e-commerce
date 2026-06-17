import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch, loginAction, showToast } from '../redux/store';
import { mockUsers } from '../data/mockData';

export const LoginPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === 'admin@nexcart.in' && password === 'Admin@123') {
        dispatch(loginAction({
          id: 'admin1', name: 'Admin', email: 'admin@nexcart.in', phone: '+91 9999999999',
          role: 'admin', isVerified: true, isBanned: false, addresses: [], wishlist: [], createdAt: '2024-01-01'
        }));
        dispatch(showToast({ message: 'Welcome back, Admin!', type: 'success' }));
        navigate('/admin');
      } else {
        const user = mockUsers.find(u => u.email === email);
        if (user) {
          dispatch(loginAction(user));
          dispatch(showToast({ message: `Welcome back, ${user.name}!`, type: 'success' }));
          navigate('/');
        } else {
          dispatch(loginAction({
            id: 'u_new', name: email.split('@')[0], email, phone: '+91 9876543200',
            role: 'user', isVerified: true, isBanned: false, addresses: [{
              id: 'a_new', fullName: email.split('@')[0], phone: '+91 9876543200',
              addressLine1: '123, Main Road', addressLine2: 'Near Station',
              city: 'Mumbai', state: 'Maharashtra', pincode: '400001', isDefault: true
            }], wishlist: [], createdAt: new Date().toISOString()
          }));
          dispatch(showToast({ message: 'Welcome to NexCart!', type: 'success' }));
          navigate('/');
        }
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy to-navy-light px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-nexcart rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-2xl font-bold text-white">Nex<span className="text-nexcart">Cart</span></span>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-navy mb-2">Welcome Back! 👋</h2>
          <p className="text-gray-500 mb-6">Login to your NexCart account</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="input-field" />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-nexcart focus:ring-nexcart" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <span className="text-sm text-nexcart hover:underline cursor-pointer">Forgot Password?</span>
            </div>
            <button type="submit" disabled={loading} className="w-full btn-primary !py-3 text-base">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>
          <button className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 rounded-lg py-2.5 hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            <span className="text-sm font-medium text-gray-600">Sign in with Google</span>
          </button>
          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account? <Link to="/register" className="text-nexcart font-medium hover:underline">Register</Link>
          </p>
        </div>
        <div className="mt-6 bg-white/10 rounded-xl p-4 text-center">
          <p className="text-white/70 text-xs mb-2">Quick Login (Demo)</p>
          <div className="flex flex-wrap justify-center gap-2">
            {mockUsers.slice(0, 3).map(u => (
              <button key={u.id} onClick={() => { setEmail(u.email); setPassword('demo123'); }} className="px-3 py-1 bg-white/20 text-white text-xs rounded-full hover:bg-white/30 transition-colors">
                {u.name.split(' ')[0]}
              </button>
            ))}
            <button onClick={() => { setEmail('admin@nexcart.in'); setPassword('Admin@123'); }} className="px-3 py-1 bg-nexcart text-white text-xs rounded-full hover:bg-nexcart-dark transition-colors">
              Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', role: 'user' as 'user' | 'seller' });
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      dispatch(showToast({ message: 'Passwords do not match!', type: 'error' }));
      return;
    }
    setLoading(true);
    setTimeout(() => {
      dispatch(loginAction({
        id: 'u_new_' + Date.now(), name: form.name, email: form.email, phone: form.phone,
        role: form.role, isVerified: true, isBanned: false, addresses: [], wishlist: [], createdAt: new Date().toISOString()
      }));
      dispatch(showToast({ message: `Welcome to NexCart, ${form.name}! 🎉`, type: 'success' }));
      navigate('/');
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy to-navy-light px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-nexcart rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-2xl font-bold text-white">Nex<span className="text-nexcart">Cart</span></span>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-navy mb-2">Create Account 🚀</h2>
          <p className="text-gray-500 mb-6">Join NexCart and start shopping or selling</p>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Rahul Kumar" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required placeholder="rahul@gmail.com" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 text-sm text-gray-500 rounded-l-lg">+91</span>
                <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required placeholder="9876543210" className="input-field !rounded-l-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">I want to</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setForm({ ...form, role: 'user' })} className={`py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${form.role === 'user' ? 'border-nexcart bg-nexcart/10 text-nexcart' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  🛒 Shop
                </button>
                <button type="button" onClick={() => setForm({ ...form, role: 'seller' })} className={`py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${form.role === 'seller' ? 'border-nexcart bg-nexcart/10 text-nexcart' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  🏪 Sell
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required placeholder="Min 8 characters" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input type="password" value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required placeholder="Re-enter password" className="input-field" />
            </div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-gray-300 text-nexcart focus:ring-nexcart" />
              <span className="text-xs text-gray-500">I agree to NexCart's <span className="text-nexcart">Terms of Service</span> and <span className="text-nexcart">Privacy Policy</span></span>
            </label>
            <button type="submit" disabled={loading} className="w-full btn-primary !py-3 text-base">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account? <Link to="/login" className="text-nexcart font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

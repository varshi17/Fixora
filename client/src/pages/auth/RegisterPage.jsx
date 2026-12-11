import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { CITY_WARDS } from '../../utils/constants';
import { ShieldAlert, User, Mail, Phone, Lock, MapPin, Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    ward: CITY_WARDS[3] || 'Ward 12',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.password) {
      toast.error('Please fill in all mandatory fields.');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register(formData);
      navigate('/citizen/dashboard', { replace: true });
    } catch {
      // toast shown in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-6 bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors pb-safe">
      {/* Header bar */}
      <header className="max-w-md mx-auto w-full flex items-center justify-between pb-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 py-1.5 px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <span className="text-[11px] font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 px-2.5 py-1 rounded-full border border-primary-200 dark:border-primary-800">
          Citizen Network
        </span>
      </header>

      {/* Main Registration Card */}
      <main className="w-full max-w-md mx-auto my-auto py-2 sm:py-4">
        <div className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-card space-y-5">
          {/* Brand header */}
          <div className="text-center space-y-1.5">
            <Link to="/" className="inline-flex items-center justify-center gap-2 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-6 h-6 stroke-[2.2]" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                FIXORA
              </span>
            </Link>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight pt-1">
              Create Citizen Account
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
              Report civic hazards, earn community badges, and track repairs in real-time.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            {/* Full Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Gurpreet Kaur"
                  required
                  className="w-full h-11 sm:h-12 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="citizen@example.com"
                  required
                  className="w-full h-11 sm:h-12 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 00000"
                  className="w-full h-11 sm:h-12 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                />
              </div>
            </div>

            {/* Municipal Ward Selector */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Primary Municipal Ward (Ludhiana)
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  name="ward"
                  value={formData.ward}
                  onChange={handleChange}
                  className="w-full h-11 sm:h-12 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition appearance-none cursor-pointer"
                >
                  {CITY_WARDS.map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Password & Confirm Password (Side-by-side on sm, stacked on mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 chars"
                    required
                    className="w-full h-11 sm:h-12 pl-10 pr-10 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="min-w-[40px] min-h-[40px] absolute right-0 top-0 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Confirm Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    required
                    className="w-full h-11 sm:h-12 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              className="w-full h-12 rounded-xl font-bold text-sm bg-primary-600 hover:bg-primary-700 text-white shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2"
            >
              <span>Complete Registration (+50 Welcome Pts)</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="pt-3 border-t border-slate-100 dark:border-[#334155] text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-primary-600 dark:text-primary-400 hover:underline">
                Sign In here &rarr;
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="p-4 text-center text-[11px] text-slate-400 dark:text-slate-500">
        Fixora • Civic Issue Reporting & Grama Panchayat Management Platform
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthButton } from '../../components/auth/AuthButton';
import { PortalSwitcher } from '../../components/auth/PortalSwitcher';
import { ShieldAlert, Mail, ArrowRight, UserPlus, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';

export function CitizenLoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('citizen@gmail.com');
  const [password, setPassword] = useState('citizen123');
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // If already logged in, redirect directly to dashboard
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') navigate('/admin/dashboard', { replace: true });
      else if (user.role === 'local' || user.role === 'panchayat') navigate('/local/dashboard', { replace: true });
      else navigate('/citizen/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password, role: 'citizen' });
      navigate('/citizen/dashboard', { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Invalid credentials. Please verify your email and password.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    toast.success(`Password reset link sent to ${email || 'your registered email'}.`);
  };

  const fillDemo = () => {
    setEmail('citizen@gmail.com');
    setPassword('citizen123');
    setErrorMsg('');
    toast.success('Loaded Citizen Demo Credentials');
  };

  return (
    <AuthLayout role="citizen" roleBadgeText="Citizen Access">
      <div className="w-full max-w-[420px] mx-auto space-y-6">
        {/* Mobile-Only Top Brand Display */}
        <div className="lg:hidden text-center space-y-2 pb-1">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <ShieldAlert className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
              FIXORA
            </span>
          </Link>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-primary-50 text-primary-700 dark:bg-primary-950/80 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
            Citizen Access
          </span>
        </div>

        {/* Portal Switcher Segment Control */}
        <PortalSwitcher currentRole="citizen" />

        {/* Heading & Subtitle */}
        <div className="space-y-1.5 text-center lg:text-left">
          <div className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-primary-50 text-primary-700 dark:bg-primary-950/80 dark:text-primary-300 border border-primary-200/80 dark:border-primary-800/80 mb-1">
            <span>Citizen Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-heading">
            Welcome Back!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Sign in to report civic issues, track your complaints, and stay connected with your community.
          </p>
        </div>

        {/* Quick Demo Helper Pill */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="min-w-0 pr-2">
            <span className="font-bold text-slate-700 dark:text-slate-300 block truncate">
              Citizen Demo: <span className="font-mono text-primary-600 dark:text-primary-400 font-semibold">citizen@gmail.com</span>
            </span>
          </div>
          <button
            type="button"
            onClick={fillDemo}
            className="px-2.5 py-1 rounded-lg bg-primary-50 hover:bg-primary-100 dark:bg-primary-950 dark:hover:bg-primary-900 text-primary-700 dark:text-primary-300 font-bold text-xs border border-primary-200 dark:border-primary-800 transition shrink-0"
          >
            Auto-Fill
          </button>
        </div>

        {/* Inline Error Message if authentication fails */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-xs font-semibold text-rose-700 dark:text-rose-300 animate-in fade-in">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthInput
            label="Email Address"
            id="citizen-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="citizen@example.com"
            required
            autoComplete="email"
            icon={Mail}
            disabled={submitting}
          />

          <PasswordInput
            label="Password"
            id="citizen-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            autoComplete="current-password"
            disabled={submitting}
            onForgotPassword={handleForgotPassword}
          />

          {/* Remember Me */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-primary-600 border-slate-300 dark:border-slate-700 focus:ring-primary-500 focus:ring-offset-0 bg-slate-50 dark:bg-slate-900 cursor-pointer"
              />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Remember this device
              </span>
            </label>
          </div>

          <AuthButton type="submit" loading={submitting} icon={ArrowRight}>
            Sign In to Citizen Portal
          </AuthButton>
        </form>

        {/* Registration Link */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-center space-y-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Don't have a citizen account?{' '}
            <Link
              to="/register"
              className="font-bold text-primary-600 dark:text-primary-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Create an account</span>
              <UserPlus className="w-3.5 h-3.5" />
            </Link>
          </p>

          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            Official official or administrator?{' '}
            <Link to="/local/login" className="font-semibold text-slate-600 dark:text-slate-400 hover:underline">
              Panchayat Login
            </Link>{' '}
            •{' '}
            <Link to="/admin/login" className="font-semibold text-slate-600 dark:text-slate-400 hover:underline">
              Super Admin
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}

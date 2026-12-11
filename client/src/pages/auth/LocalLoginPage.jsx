import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthButton } from '../../components/auth/AuthButton';
import { PortalSwitcher } from '../../components/auth/PortalSwitcher';
import { Building2, Mail, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalLoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('local@gmail.com');
  const [password, setPassword] = useState('local123');
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // If already authenticated, redirect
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
      setErrorMsg('Please enter both your authorized official email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password, role: 'local' });
      navigate('/local/dashboard', { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Authentication failed. Verify official government credentials with your Panchayat administrator.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    toast('Official password recovery request forwarded to District Nodal Officer.', {
      icon: '🛡️'
    });
  };

  const fillDemo = () => {
    setEmail('local@gmail.com');
    setPassword('local123');
    setErrorMsg('');
    toast.success('Loaded Official Panchayat Demo Credentials');
  };

  return (
    <AuthLayout role="local" roleBadgeText="Local Panchayat Access">
      <div className="w-full max-w-[420px] mx-auto space-y-6">
        {/* Mobile-Only Top Brand Display */}
        <div className="lg:hidden text-center space-y-2 pb-1">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Building2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
              FIXORA
            </span>
          </Link>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-50 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
            Local Panchayat Access
          </span>
        </div>

        {/* Portal Switcher Segment Control */}
        <PortalSwitcher currentRole="local" />

        {/* Heading & Subtitle */}
        <div className="space-y-1.5 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-50 text-teal-800 dark:bg-teal-950/80 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/80 mb-1">
            <ShieldCheck className="w-3 h-3 text-teal-600 dark:text-teal-400" />
            <span>LOCAL PANCHAYAT ACCESS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-heading">
            Local Administration Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Manage community complaints, coordinate field workers, and improve local public services.
          </p>
        </div>

        {/* Official Demo Helper Pill */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="min-w-0 pr-2">
            <span className="font-bold text-slate-700 dark:text-slate-300 block truncate">
              Panchayat Demo: <span className="font-mono text-teal-600 dark:text-teal-400 font-semibold">local@gmail.com</span>
            </span>
            <span className="text-[11px] text-slate-400 truncate block">Er. Rajesh Verma • PWD Division</span>
          </div>
          <button
            type="button"
            onClick={fillDemo}
            className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 dark:bg-teal-950 dark:hover:bg-teal-900 text-teal-800 dark:text-teal-300 font-bold text-xs border border-teal-200 dark:border-teal-800 transition shrink-0"
          >
            Auto-Fill
          </button>
        </div>

        {/* Inline Error Message */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-xs font-semibold text-rose-700 dark:text-rose-300 animate-in fade-in">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthInput
            label="Authorized Official Email"
            id="local-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="official@panchayat.gov.in"
            required
            autoComplete="username"
            icon={Mail}
            disabled={submitting}
          />

          <PasswordInput
            label="Security Password"
            id="local-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter authorized password"
            required
            autoComplete="current-password"
            disabled={submitting}
            onForgotPassword={handleForgotPassword}
          />

          {/* Remember Device */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 border-slate-300 dark:border-slate-700 focus:ring-teal-500 focus:ring-offset-0 bg-slate-50 dark:bg-slate-900 cursor-pointer"
              />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Keep official session active
              </span>
            </label>
          </div>

          <AuthButton type="submit" loading={submitting} icon={ArrowRight}>
            Secure Sign In
          </AuthButton>
        </form>

        {/* Support & Alternate Access Links */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-center space-y-2">
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Need access for your Panchayat? Contact District Nodal Officer.</span>
          </p>

          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            Citizen resident?{' '}
            <Link to="/citizen/login" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
              Citizen Login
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

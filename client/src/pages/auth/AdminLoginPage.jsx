import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { AuthInput } from '../../components/auth/AuthInput';
import { PasswordInput } from '../../components/auth/PasswordInput';
import { AuthButton } from '../../components/auth/AuthButton';
import { PortalSwitcher } from '../../components/auth/PortalSwitcher';
import { Shield, Mail, ArrowRight, Lock, AlertTriangle, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminLoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('admin123');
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
      setErrorMsg('Please enter both your authorized administrator email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password, role: 'admin' });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Authentication failed. Super Admin credentials rejected. Access attempt recorded.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    toast('Security recovery protocol initiated. Check hardware security key or contact Director General.', {
      icon: '🔐'
    });
  };

  const fillDemo = () => {
    setEmail('admin@gmail.com');
    setPassword('admin123');
    setErrorMsg('');
    toast.success('Loaded Super Admin Demo Credentials (Dr. Pooja Malhotra, IAS)');
  };

  return (
    <AuthLayout role="admin" roleBadgeText="Authorized Administrators Only">
      <div className="w-full max-w-[420px] mx-auto space-y-6">
        {/* Mobile-Only Top Brand Display */}
        <div className="lg:hidden text-center space-y-2 pb-1">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Shield className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
              FIXORA
            </span>
          </Link>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            Authorized Administrators Only
          </span>
        </div>

        {/* Portal Switcher Segment Control */}
        <PortalSwitcher currentRole="admin" />

        {/* Heading & Subtitle */}
        <div className="space-y-1.5 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/80 mb-1">
            <Lock className="w-3 h-3 text-rose-600 dark:text-rose-400" />
            <span>AUTHORIZED ADMINISTRATORS ONLY</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-heading">
            System Administration
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Securely access the FIXORA administration platform to oversee operations, manage services, and monitor system performance.
          </p>
        </div>

        {/* Administrator Demo Helper Pill */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="min-w-0 pr-2">
            <span className="font-bold text-slate-700 dark:text-slate-300 block truncate">
              Directorate Demo: <span className="font-mono text-indigo-600 dark:text-indigo-400 font-semibold">admin@gmail.com</span>
            </span>
            <span className="text-[11px] text-slate-400 truncate block">Dr. Pooja Malhotra, IAS</span>
          </div>
          <button
            type="button"
            onClick={fillDemo}
            className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-800 dark:text-indigo-300 font-bold text-xs border border-indigo-200 dark:border-indigo-800 transition shrink-0"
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

        {/* Admin Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthInput
            label="Administrator Email"
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="commissioner@directorate.gov.in"
            required
            autoComplete="username"
            icon={Mail}
            disabled={submitting}
          />

          <PasswordInput
            label="Directorate Security Key / Password"
            id="admin-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter security key"
            required
            autoComplete="current-password"
            disabled={submitting}
            onForgotPassword={handleForgotPassword}
          />

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
            <span>
              Restricted Access: Unauthorized access attempts are monitored and logged under Municipal IT Security Directive.
            </span>
          </div>

          <AuthButton type="submit" loading={submitting} icon={ArrowRight}>
            Secure Sign In
          </AuthButton>
        </form>

        {/* Alternate Portals Navigation */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-center space-y-1">
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            Not a Super Admin?{' '}
            <Link to="/citizen/login" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
              Citizen Portal
            </Link>{' '}
            •{' '}
            <Link to="/local/login" className="font-semibold text-slate-600 dark:text-slate-400 hover:underline">
              Local Panchayat
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}

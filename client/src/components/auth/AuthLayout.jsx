import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { AuthBrandPanel } from './AuthBrandPanel';
import { ArrowLeft, Sun, Moon, ShieldAlert, Building2, Shield } from 'lucide-react';

export function AuthLayout({
  role = 'citizen', // 'citizen' | 'local' | 'admin'
  children,
  roleBadgeText
}) {
  const { theme, toggleTheme } = useTheme();

  const roleIcons = {
    citizen: ShieldAlert,
    local: Building2,
    admin: Shield
  };

  const RoleIcon = roleIcons[role] || ShieldAlert;

  const defaultBadges = {
    citizen: 'Citizen Portal',
    local: 'Local Panchayat Access',
    admin: 'Authorized Administrators Only'
  };

  const badgeText = roleBadgeText || defaultBadges[role] || 'Government Portal';

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors pb-safe">
      {/* 1. Header Bar: Home Link, Portal Identity & Accessible Theme Toggle */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 py-1.5 px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label="Back to FIXORA Homepage"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Right side controls: Theme Toggle & Portal Tag */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <RoleIcon className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
            <span>{badgeText}</span>
          </span>

          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Toggle Light and Dark Mode"
            title="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
            )}
          </button>
        </div>
      </header>

      {/* 2. Main Auth Card: 2-Column Responsive Layout */}
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-6 my-auto">
        <div className="w-full bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-[#334155] rounded-3xl shadow-card overflow-hidden flex flex-col lg:flex-row items-stretch">
          {/* Left Section: Role Brand & Visual Experience (52% on Desktop, hidden on Mobile) */}
          <div className="hidden lg:flex lg:w-[52%]">
            <AuthBrandPanel role={role} />
          </div>

          {/* Right Section: Focused Login Panel (48% on Desktop, 100% on Mobile) */}
          <div className="w-full lg:w-[48%] p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            {children}
          </div>
        </div>
      </main>

      {/* 3. Minimal Professional Footer */}
      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-center text-xs text-slate-400 dark:text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} FIXORA Civic Intelligence & Grama Panchayat Governance Platform. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  ShieldAlert,
  Sun,
  Moon,
  LogOut,
  Sparkles,
  MapPin,
  Menu
} from 'lucide-react';

export function CitizenHeader({ onOpenMobileDrawer, onOpenMobile }) {
  const handleOpenDrawer = onOpenMobileDrawer || onOpenMobile;
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] w-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-[#334155] transition-colors shadow-xs">
      <div className="w-full px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Mobile Toggle & Brand/Ward identity */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          {/* Mobile Hamburger (visible on < 1024px) */}
          <button
            onClick={handleOpenDrawer}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            aria-label="Open Citizen Navigation"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/citizen/dashboard" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-all shrink-0">
              <ShieldAlert className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  FIXORA
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase font-black px-1.5 sm:px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300 border border-primary-200 dark:border-primary-800 shrink-0">
                  Citizen
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 hidden sm:flex items-center gap-1 -mt-0.5 truncate">
                <MapPin className="w-3 h-3 text-primary-500 shrink-0" />
                <span className="truncate">{user?.ward || 'Ward 12 - Model Town Market'}, Baddowal Grama Panchayat</span>
              </p>
            </div>
          </Link>
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Civic Points Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200/80 dark:border-primary-800 text-primary-800 dark:text-primary-300 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>{user?.stats?.civicPoints || 850} Pts</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* User Mini Profile */}
          <div className="flex items-center gap-2 sm:gap-3 pl-1 sm:pl-2 border-l border-slate-200 dark:border-[#334155]">
            <Link to="/citizen/profile" className="flex items-center gap-2.5">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                alt={user?.name || 'Citizen'}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover border border-primary-500 shadow-xs"
              />
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[120px]">
                  {user?.name || 'Aarav Sharma'}
                </p>
                <p className="text-[10px] font-bold text-primary-600 dark:text-primary-400 uppercase leading-tight">
                  Citizen
                </p>
              </div>
            </Link>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 p-2 sm:py-2 sm:px-3 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 font-bold text-xs transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden lg:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

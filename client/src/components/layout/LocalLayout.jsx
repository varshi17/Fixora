import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { AppSidebar } from './AppSidebar';
import { departmentApi } from '../../api/departmentApi';
import {
  Building2,
  Bell,
  Sun,
  Moon,
  Menu,
  LogOut,
  User,
  Settings,
  Calendar,
  ChevronDown,
  MapPin,
  HardHat,
  AlertTriangle,
  Radio,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalLayout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);

  // Lock body scroll on mobile drawer open
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  useEffect(() => {
    departmentApi.getNotifications().then((notifs) => {
      const unread = notifs.filter((n) => !n.read).length;
      setUnreadCount(unread);
    });
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success('Signed out of Grama Panchayat Portal');
    navigate('/');
  };

  const currentDateFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      {/* Top Official Government Header - Elevated Civic Tech Navbar */}
      <header className="fixed top-0 left-0 right-0 z-[1000] w-full bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs">
        <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-10 h-16 sm:h-20 flex items-center justify-between gap-2.5 sm:gap-3">
          {/* 1. Left: Mobile Menu & Panchayat Brand Anchor */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Mobile Hamburger (visible below 1024px) */}
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/local/dashboard" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 group-hover:shadow-md transition-all shrink-0">
                <Building2 className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading">
                    FIXORA
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-wider bg-primary-50 text-primary-700 dark:bg-primary-950/80 dark:text-primary-300 border border-primary-200/80 dark:border-primary-800/80 shrink-0">
                    Panchayat Desk
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="truncate">{user?.department || 'Public Works Department (PWD)'}</span>
                </div>
              </div>
            </Link>
          </div>

          {/* 2. Center: Panchayat Operational Governance & Live Field Telemetry */}
          <div className="hidden lg:flex items-center gap-2.5 min-w-0">
            {/* Ward & Panchayat Scope Pill */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs shadow-2xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
                <span>{user?.ward || 'Ward 12 - Model Town'}</span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">Baddowal Grama Panchayat</span>
              <span className="text-slate-300 dark:text-slate-700 hidden 2xl:inline">•</span>
              <span className="text-slate-400 dark:text-slate-500 hidden 2xl:inline">{user?.district || 'Ludhiana'}</span>
            </div>

            {/* Live Field Telemetry: P0 Hazard Alert */}
            <Link
              to="/local/priority-queue"
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/60 border border-amber-200/80 dark:border-amber-800/80 text-amber-800 dark:text-amber-300 text-xs font-bold transition shadow-2xs group"
              title="View P0 Priority Escalation Queue"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>1 Critical P0 Alert</span>
            </Link>

            {/* Field Workers On-Duty Pill */}
            <Link
              to="/local/workers"
              className="hidden 2xl:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition shadow-2xs"
              title="View Active Field Workers"
            >
              <HardHat className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>8 Crew On-Duty</span>
            </Link>
          </div>

          {/* 3. Right: Field Quick Actions, Date, Alerts & Officer Profile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Action: Publish Broadcast Notice */}
            <Link
              to="/local/announcements"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-xs transition active:scale-95"
              title="Publish Ward / Public Notice"
            >
              <Radio className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Broadcast Notice</span>
            </Link>

            {/* Current Date Display */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
              <span>{currentDateFormatted}</span>
            </div>

            {/* Notification Bell with Ping */}
            <Link
              to="/local/notifications"
              className="relative p-2 sm:p-2.5 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Official Notifications"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />}
            </button>

            {/* Officer Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 p-1 sm:px-2.5 sm:py-1.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition shadow-2xs"
              >
                <div className="relative">
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={user?.name}
                    className="w-8 h-8 rounded-xl object-cover border border-primary-500 shadow-2xs"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0F172A]" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight truncate max-w-[130px]">
                    {user?.name || 'Er. Rajesh Verma'}
                  </p>
                  <p className="text-[10px] text-primary-600 dark:text-primary-400 font-semibold leading-tight truncate max-w-[130px]">
                    {user?.designation?.split('(')[0] || 'Sub-Divisional Engineer'}
                  </p>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 hidden sm:block transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                  <div
                    className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white dark:bg-[#111827] rounded-2xl shadow-xl border border-slate-200 dark:border-[#334155] py-2 z-50 animate-in fade-in"
                    onClick={() => setProfileDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{user?.name || 'Er. Rajesh Verma'}</p>
                      <p className="text-[11px] font-semibold text-primary-600 dark:text-primary-400">{user?.department || 'Public Works Department (PWD)'}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{user?.ward || 'Ward 12 - Model Town Market'}</p>
                    </div>

                    <Link
                      to="/local/profile"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition"
                    >
                      <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      <span>Officer Profile</span>
                    </Link>

                    <Link
                      to="/local/settings"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Portal Settings</span>
                    </Link>

                    <Link
                      to="/local/assigned"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      <span>Assigned Complaints</span>
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-t border-slate-100 dark:border-slate-800 transition"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace - Top padding accounts for fixed header */}
      <div className="flex-1 flex w-full relative pt-16 sm:pt-20">
        {/* Unified Sidebar: Desktop fixed (w-[260px]/w-[76px]) + Mobile slide-in drawer */}
        <AppSidebar
          role="local"
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          unreadCount={unreadCount}
        />

        {/* Dynamic Page Outlet Container with responsive margin */}
        <main
          className={`flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 xl:p-10 pb-8 bg-[#F8FAFC] dark:bg-[#080D1A] transition-[margin] duration-300 ml-0 ${
            sidebarCollapsed ? 'lg:ml-[76px]' : 'lg:ml-[260px]'
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

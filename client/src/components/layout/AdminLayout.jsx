import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { AppSidebar } from './AppSidebar';
import { OfflineBanner } from '../issues/OfflineBanner';
import {
  Shield,
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  LogOut,
  User,
  Settings,
  ChevronDown,
  Sparkles,
  Radio,
  Landmark,
  Calendar,
  ShieldCheck,
  AlertTriangle,
  Building2,
  FileCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminLayout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  // Lock body scroll on mobile drawer open
  React.useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    navigate(`/admin/issues?search=${encodeURIComponent(globalSearch.trim())}`);
  };

  const handleLogout = () => {
    logout();
    toast.success('Signed out of Super Admin Portal');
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
      <OfflineBanner />

      {/* Top Super Admin Header - High Performance Command Center Navbar */}
      <header className="fixed top-0 left-0 right-0 z-[1000] w-full bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs">
        <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-10 h-16 sm:h-20 flex items-center justify-between gap-2.5 sm:gap-3">
          {/* 1. Left: Mobile Trigger & Super Admin Directorate Identity */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
              aria-label="Open administration navigation"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/admin/dashboard" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 group-hover:shadow-md transition-all shrink-0">
                <Shield className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading">
                    FIXORA
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 shrink-0">
                    Super Admin
                  </span>
                </div>
                <p className="text-xs font-bold text-primary-600 dark:text-primary-400 truncate hidden sm:block">
                  Smart City & Municipal Directorate
                </p>
              </div>
            </Link>
          </div>

          {/* 2. Center: Global Command Search & Citywide Live Telemetry */}
          <div className="hidden md:flex flex-1 items-center gap-3 max-w-xl mx-4">
            {/* Command Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search ticket #, citizen, ward, or department..."
                className="w-full pl-10 pr-12 py-2 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition shadow-2xs"
              />
              <kbd className="hidden lg:inline-flex items-center absolute right-3 top-2.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 shadow-2xs">
                ⌘K
              </kbd>
            </form>

            {/* AI Monitoring Telemetry Pill */}
            <Link
              to="/admin/ai-monitoring"
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/60 border border-indigo-200/80 dark:border-indigo-800/80 text-indigo-800 dark:text-indigo-300 text-xs font-bold transition shadow-2xs shrink-0"
              title="View AI Automated Triage Metrics"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>AI Triage: 98.4%</span>
            </Link>

            {/* Citywide P0 Escalation Telemetry */}
            <Link
              to="/admin/issues"
              className="hidden 2xl:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/60 border border-rose-200/80 dark:border-rose-800/80 text-rose-800 dark:text-rose-300 text-xs font-bold transition shadow-2xs shrink-0"
              title="Citywide Critical Grievances"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>18 Critical P0</span>
            </Link>
          </div>

          {/* 3. Right: Platform Notice Action, Alerts, Date & Commissioner Profile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Action: Publish Platform Advisory */}
            <Link
              to="/admin/announcements"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-xs transition active:scale-95"
              title="Broadcast Citywide Advisory"
            >
              <Radio className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Broadcast Advisory</span>
            </Link>

            {/* Date Display */}
            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
              <span>{currentDateFormatted}</span>
            </div>

            {/* Central Directorate Alerts Button */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="p-2 sm:p-2.5 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 relative transition"
                aria-label="Directorate Alerts"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-black text-white flex items-center justify-center animate-pulse">
                  4
                </span>
              </button>

              {/* Alerts Popover */}
              {notifDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotifDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-xl p-3.5 z-50 text-xs space-y-2 animate-in fade-in">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 px-1">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">Central Directorate Alerts</span>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300">
                        4 Unresolved
                      </span>
                    </div>
                    <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                      <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/40 text-rose-900 dark:text-rose-200 space-y-0.5">
                        <p className="font-bold">Critical Waterlogging Hazard in Sarabha Nagar</p>
                        <p className="text-[11px] text-rose-700 dark:text-rose-300">AI escalated priority to P0 (SLA target &lt; 4 hours).</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/40 text-amber-900 dark:text-amber-200 space-y-0.5">
                        <p className="font-bold">New Panchayat Official Registered</p>
                        <p className="text-[11px]">Baddowal Panchayat Secretary account awaits zonal authorization.</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 space-y-0.5">
                        <p className="font-bold">Drainage Dept SLA compliance report available</p>
                        <p className="text-[11px] text-slate-500">Weekly resolution percentage recorded at 89.2%.</p>
                      </div>
                    </div>
                    <Link
                      to="/admin/audit-logs"
                      onClick={() => setNotifDropdownOpen(false)}
                      className="block text-center py-2 font-bold text-primary-600 dark:text-primary-400 hover:underline pt-2 border-t border-slate-100 dark:border-slate-800"
                    >
                      View Complete City Audit Trail &rarr;
                    </Link>
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />}
            </button>

            {/* Commissioner / Director Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 p-1 sm:px-2.5 sm:py-1.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition shadow-2xs"
              >
                <div className="relative">
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100'}
                    alt={user?.name || 'Admin'}
                    className="w-8 h-8 rounded-xl object-cover border border-primary-500 shadow-2xs"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0F172A]" />
                </div>
                <div className="hidden sm:block text-left text-xs">
                  <p className="font-bold text-slate-900 dark:text-white leading-tight truncate max-w-[130px]">
                    {user?.name?.split(' ')[0] || 'Dr. Pooja'}
                  </p>
                  <p className="text-[10px] text-primary-600 dark:text-primary-400 font-semibold leading-tight truncate max-w-[130px]">
                    Municipal Commissioner
                  </p>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 hidden sm:block transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                  <div
                    className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-xl py-2 z-50 text-xs animate-in fade-in"
                    onClick={() => setProfileDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{user?.name || 'Dr. Pooja Malhotra, IAS'}</p>
                      <p className="text-[11px] font-semibold text-primary-600 dark:text-primary-400">Commissioner & Directorate General</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{user?.email || 'admin@fixora.gov.in'}</p>
                    </div>

                    <Link
                      to="/admin/settings"
                      className="flex items-center gap-2.5 px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition font-semibold"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>System Settings</span>
                    </Link>

                    <Link
                      to="/admin/audit-logs"
                      className="flex items-center gap-2.5 px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition font-semibold"
                    >
                      <FileCheck className="w-4 h-4 text-indigo-500" />
                      <span>Security & Audit Logs</span>
                    </Link>

                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-bold border-t border-slate-100 dark:border-slate-800 transition"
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
          role="admin"
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
        />

        {/* Primary Content View Area with responsive margin */}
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

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Sun, Moon, Menu, X, ShieldCheck, User, LogOut, Building2,
  Shield, ChevronDown, PlusCircle, BarChart2, MapPin, Info, ArrowRight
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works', icon: Info },
  { label: 'Open Data', href: '#stats', icon: BarChart2 },
  { label: 'Transparency', href: '/public/transparency', icon: ShieldCheck },
];

const PORTAL_OPTIONS = [
  {
    to: '/login?role=citizen',
    label: '1. Citizen Portal',
    desc: 'File complaints & track progress',
    icon: User,
    color: 'text-primary-600 dark:text-primary-400',
    bg: 'bg-primary-50 dark:bg-primary-950/60',
  },
  {
    to: '/login?role=local',
    label: '2. Panchayat Portal',
    desc: 'Ward administration & dispatch',
    icon: Building2,
    color: 'text-sky-600 dark:text-sky-400',
    bg: 'bg-sky-50 dark:bg-sky-950/60',
  },
  {
    to: '/login?role=admin',
    label: '3. Super Admin',
    desc: 'City command & AI monitoring',
    icon: Shield,
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-950/60',
  },
];

export function Navbar() {
  const { user, isAuthenticated, logout, role } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isLanding = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const getDashLink = () => {
    if (role === 'admin') return '/admin/dashboard';
    if (role === 'local' || role === 'panchayat') return '/local/dashboard';
    return '/citizen/dashboard';
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md shadow-soft border-b border-[#E2E8F0] dark:border-[#334155]'
          : 'bg-white dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-[#334155]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">

          {/* ── Brand Logo ── */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 rounded-lg"
          >
            <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center shadow-primary group-hover:bg-primary-700 transition-colors duration-200">
              <ShieldCheck className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <div className="leading-none">
              <span className="font-heading text-[18px] font-700 text-heading dark:text-white tracking-tight leading-none">
                FIXORA
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-muted dark:text-slate-400 mt-0.5">
                Civic Issue Resolution
              </span>
            </div>
          </Link>

          {/* ── Center Nav (desktop, landing only) ── */}
          {isLanding && (
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="px-3.5 py-2 rounded-lg text-nav font-medium text-body dark:text-slate-300
                             hover:text-primary-600 dark:hover:text-primary-400
                             hover:bg-primary-50 dark:hover:bg-primary-950/40
                             transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}

          {/* ── Right side actions ── */}
          <div className="flex items-center gap-2.5">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle colour theme"
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white
                         hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-150
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {theme === 'dark'
                ? <Sun className="w-4.5 h-4.5 text-amber-400" />
                : <Moon className="w-4.5 h-4.5 text-slate-700" />}
            </button>

            {isAuthenticated && user ? (
              /* Authenticated state */
              <div className="flex items-center gap-2">
                <Link
                  to={getDashLink()}
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl
                             bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700
                             border border-slate-200 dark:border-slate-700 transition-all duration-150
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80'}
                    alt={user.name || 'User avatar'}
                    className="w-7 h-7 rounded-lg object-cover ring-2 ring-primary-600/30"
                  />
                  <div className="text-left">
                    <p className="text-[13px] font-semibold text-heading dark:text-white leading-none">{user.name?.split(' ')[0]}</p>
                    <p className="text-[11px] text-primary-600 dark:text-primary-400 font-medium mt-0.5 capitalize">{role}</p>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-medium
                             text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40
                             hover:bg-red-100 dark:hover:bg-red-900/50 border border-red-100 dark:border-red-900
                             transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              /* Portal Login dropdown */
              <div className="relative inline-block">
                <button
                  onClick={() => setLoginOpen(o => !o)}
                  aria-expanded={loginOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                             text-sm font-semibold transition-all duration-150 shadow-xs
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                    loginOpen
                      ? 'bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 border border-primary-400 dark:border-primary-600 ring-2 ring-primary-500/20'
                      : 'text-slate-800 dark:text-slate-100 bg-white hover:bg-slate-50 dark:bg-[#1E293B] dark:hover:bg-slate-700 border border-[#E2E8F0] dark:border-[#334155]'
                  }`}
                >
                  <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  <span>Log in</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${loginOpen ? 'rotate-180' : ''}`} />
                </button>

                {loginOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setLoginOpen(false)} />
                    <div
                      role="menu"
                      style={{ left: '50%', transform: 'translateX(-50%)' }}
                      className="absolute top-full mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white dark:bg-[#111827] rounded-2xl
                                 shadow-xl border border-[#E2E8F0] dark:border-[#334155]
                                 p-2 z-50 transition-opacity duration-150"
                    >
                      {/* Top Caret pointer pointing directly to Log in button */}
                      <div
                        style={{ left: '50%', transform: 'translateX(-50%) rotate(45deg)' }}
                        className="absolute -top-1.5 w-3 h-3 bg-white dark:bg-[#111827] border-t border-l border-[#E2E8F0] dark:border-[#334155] pointer-events-none"
                      />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-[#E2E8F0] dark:border-[#334155] mb-1.5">
                          <span className="text-[11px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider">
                            Select portal
                          </span>
                          <span className="text-[10px] font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 px-1.5 py-0.5 rounded-md">
                            3 Portals
                          </span>
                        </div>
                        <div className="space-y-1">
                          {PORTAL_OPTIONS.map(({ to, label, desc, icon: Icon, color, bg }) => (
                            <Link
                              key={to}
                              to={to}
                              role="menuitem"
                              onClick={() => setLoginOpen(false)}
                              className="group flex items-center gap-3 px-2.5 py-2.5 rounded-xl transition-all duration-150
                                         hover:bg-primary-50 dark:hover:bg-[#1E293B]
                                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                            >
                              <div className={`w-8 h-8 rounded-xl ${bg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}>
                                <Icon className={`w-4 h-4 ${color}`} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                  {label}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                                  {desc}
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Report Issue CTA */}
            <Link
              to={isAuthenticated && (role === 'citizen' || role === 'user') ? '/citizen/report' : '/login?role=citizen'}
              title="Report Civic Issue"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg
                         text-xs sm:text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700
                         shadow-sm transition-all duration-150 active:scale-95
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <PlusCircle className="w-4 h-4 text-white shrink-0" strokeWidth={2.2} />
              <span className="hidden sm:inline">Report Issue</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg text-muted hover:text-heading dark:text-slate-400 dark:hover:text-white
                         hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-150
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] px-4 py-4 space-y-1 animate-fade-in-up">
          {isLanding && NAV_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-nav font-medium text-body
                         dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400
                         hover:bg-primary-50 dark:hover:bg-primary-950/40 transition-all duration-150"
            >
              <Icon className="w-4 h-4 text-primary-500" />
              {label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
            {PORTAL_OPTIONS.map(({ to, label, icon: Icon, color, bg }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-nav font-medium
                           text-body dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-150"
              >
                <div className={`w-7 h-7 rounded-lg ${bg} flex items-center justify-center`}>
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                </div>
                {label}
              </Link>
            ))}
          </div>
          {!isAuthenticated && (
            <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
              <Link
                to="/login?role=citizen"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-2.5 rounded-xl text-nav font-bold
                           text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200
                           dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-all duration-150"
              >
                Log in
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  FileText,
  Radio,
  MapPin,
  Bell,
  Award,
  User,
  Settings,
  PlusCircle,
  Sparkles,
  LogOut,
  Building2,
  Shield,
  ShieldAlert,
  Landmark,
  ClipboardList,
  CheckSquare,
  HardHat,
  FolderKanban,
  Megaphone,
  BarChart3,
  Users,
  UserCheck,
  Grid,
  Layers,
  Tags,
  Compass,
  History,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AppSidebar({
  role = 'citizen', // 'citizen' | 'local' | 'admin'
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
  unreadCount = 0
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Close drawer on Escape key press
  React.useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onCloseMobile) {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const handleLogout = () => {
    logout();
    const portalName =
      role === 'admin'
        ? 'Super Admin Portal'
        : role === 'local'
        ? 'Grama Panchayat Portal'
        : 'Citizen Portal';
    toast.success(`Signed out of ${portalName}`);
    navigate('/');
  };

  // Role Configuration: Identity & Navigation Sections
  const getRoleConfig = () => {
    switch (role) {
      case 'admin':
        return {
          title: 'FIXORA',
          subtitle: 'Super Admin',
          icon: Shield,
          badgeColor: 'bg-primary-100 text-primary-900 dark:bg-primary-950 dark:text-primary-300 border-primary-200 dark:border-primary-800',
          homePath: '/admin/dashboard',
          sections: [
            {
              title: 'Operations & Directory',
              items: [
                { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
                { to: '/admin/users', label: 'User Management', icon: Users },
                { to: '/admin/citizens', label: 'Citizen Directory', icon: UserCheck },
                { to: '/admin/officials', label: 'Local Officials', icon: Building2 },
              ]
            },
            {
              title: 'Territory & Governance',
              items: [
                { to: '/admin/panchayats', label: 'Panchayat Management', icon: Landmark, badge: 'New' },
                { to: '/admin/districts', label: 'Districts & Mandals', icon: MapPin },
                { to: '/admin/wards', label: 'Ward Management', icon: Grid },
                { to: '/admin/departments', label: 'Departments', icon: Layers },
              ]
            },
            {
              title: 'Grievance & AI Telemetry',
              items: [
                { to: '/admin/issues', label: 'All Complaints', icon: ClipboardList },
                { to: '/admin/ai-monitoring', label: 'AI Monitoring', icon: Sparkles, badge: 'AI', isAi: true },
                { to: '/admin/categories', label: 'Categories', icon: Tags },
              ]
            },
            {
              title: 'System & Intelligence',
              items: [
                { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
                { to: '/admin/announcements', label: 'Announcements', icon: Megaphone },
                { to: '/admin/audit-logs', label: 'Audit Logs', icon: History },
                { to: '/admin/settings', label: 'System Settings', icon: Settings },
              ]
            }
          ]
        };

      case 'local':
        return {
          title: 'FIXORA',
          subtitle: 'Panchayat Desk',
          icon: Building2,
          badgeColor: 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 border-primary-200 dark:border-primary-800',
          homePath: '/local/dashboard',
          sections: [
            {
              title: 'Daily Operations',
              items: [
                { to: '/local/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { to: '/local/complaints', label: 'Complaints', icon: ClipboardList },
                { to: '/local/priority-queue', label: 'AI Priority Queue', icon: Sparkles, badge: 'AI', isAi: true },
                { to: '/local/assigned', label: 'Assigned Issues', icon: CheckSquare },
              ]
            },
            {
              title: 'Field & Infrastructure',
              items: [
                { to: '/local/workers', label: 'Field Workers', icon: HardHat },
                { to: '/local/projects', label: 'Development Projects', icon: FolderKanban },
                { to: '/local/departments', label: 'Departments', icon: Layers },
              ]
            },
            {
              title: 'Governance & Insights',
              items: [
                { to: '/local/village', label: 'Village Overview', icon: Landmark },
                { to: '/local/announcements', label: 'Announcements', icon: Megaphone },
                { to: '/local/reports', label: 'Reports & Analytics', icon: BarChart3 },
              ]
            },
            {
              title: 'Account & Settings',
              items: [
                { to: '/local/notifications', label: 'Notifications', icon: Bell, count: unreadCount },
                { to: '/local/profile', label: 'Official Profile', icon: User },
                { to: '/local/settings', label: 'Settings', icon: Settings },
              ]
            }
          ]
        };

      case 'citizen':
      default:
        return {
          title: 'FIXORA',
          subtitle: 'Citizen Portal',
          icon: ShieldAlert,
          badgeColor: 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 border-primary-200 dark:border-primary-800',
          homePath: '/citizen/dashboard',
          sections: [
            {
              title: 'Civic Activities',
              items: [
                { to: '/citizen/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { to: '/citizen/reports', label: 'My Reports', icon: FileText },
                { to: '/citizen/nearby', label: 'Nearby Feed', icon: Radio },
              ]
            },
            {
              title: 'Rewards & Account',
              items: [
                { to: '/citizen/notifications', label: 'Notifications', icon: Bell, count: unreadCount },
                { to: '/citizen/rewards', label: 'Rewards & Points', icon: Award },
                { to: '/citizen/profile', label: 'Citizen Profile', icon: User },
                { to: '/citizen/settings', label: 'Settings', icon: Settings },
              ]
            }
          ]
        };
    }
  };

  const config = getRoleConfig();
  const HeaderIcon = config.icon;

  const renderContent = (isMobileView = false) => {
    const isCollapsed = !isMobileView && collapsed;

    return (
      <div className="flex flex-col h-full bg-white dark:bg-[#0F172A] text-[#475569] dark:text-[#CBD5E1] select-none">
        {/* Mobile Slide-in Drawer Header (Close button only on mobile) */}
        {isMobileView && (
          <div className="p-3.5 border-b border-[#E2E8F0] dark:border-[#334155] bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between shrink-0">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Navigation Menu
            </span>
            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* 2. User Profile Miniature (Above Navigation) */}
        {!isCollapsed ? (
          <div className="p-3.5 border-b border-[#E2E8F0] dark:border-[#334155] bg-slate-50/70 dark:bg-slate-900/60 shrink-0">
            <div className="flex items-center gap-3">
              <img
                src={
                  user?.avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'
                }
                alt={user?.name || 'User'}
                className="w-10 h-10 rounded-xl object-cover border-2 border-primary-500 shadow-xs shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {user?.name || 'Authorized User'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {user?.designation || user?.email || 'Active Resident'}
                </p>
              </div>
            </div>

            {/* Civic Points or Online Status */}
            {role === 'citizen' ? (
              <div className="mt-2.5 px-2.5 py-1 rounded-lg bg-primary-50 dark:bg-primary-950/70 border border-primary-200/80 dark:border-primary-800/60 flex items-center justify-between text-xs font-bold text-primary-700 dark:text-primary-300">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Civic Rewards</span>
                </span>
                <span className="font-mono">{user?.stats?.civicPoints || 850} pts</span>
              </div>
            ) : (
              <div className="mt-2.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-between text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Official On-Duty</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider">ONLINE</span>
              </div>
            )}
          </div>
        ) : (
          <div className="py-3 border-b border-[#E2E8F0] dark:border-[#334155] bg-slate-50/70 dark:bg-slate-900/60 flex flex-col items-center justify-center shrink-0">
            <img
              src={
                user?.avatar ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'
              }
              alt="User"
              className="w-9 h-9 rounded-xl object-cover border-2 border-primary-500 shadow-xs"
            />
          </div>
        )}

        {/* 3. Navigation List */}
        <nav className="flex-1 p-3 space-y-4 overflow-y-auto overflow-x-hidden">
          {config.sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              {!isCollapsed && (
                <p className="px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {section.title}
                </p>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.to;

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => {
                        if (isMobileView && onCloseMobile) onCloseMobile();
                      }}
                      className={({ isActive: active }) =>
                        `group relative flex items-center min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 ${
                          isCollapsed
                            ? 'justify-center px-2 py-2.5'
                            : 'justify-between px-3 py-2.5'
                        } ${
                          active
                            ? 'bg-primary-600 text-white shadow-sm'
                            : item.isAction
                            ? 'bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/60 border border-primary-200 dark:border-primary-800'
                            : 'text-slate-600 dark:text-[#CBD5E1] hover:bg-[#EFF6FF] dark:hover:bg-[#1E293B] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                        }`
                      }
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            item.isAi
                              ? 'text-amber-500 dark:text-amber-400 group-hover:scale-110 transition-transform'
                              : item.isAction && !isActive
                              ? 'text-primary-600 dark:text-primary-400'
                              : ''
                          }`}
                        />
                        {!isCollapsed && <span className="truncate">{item.label}</span>}
                      </div>

                      {/* Badges on expanded view */}
                      {!isCollapsed && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          {item.badge && (
                            <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-md bg-amber-400/20 text-amber-600 dark:text-amber-300 border border-amber-400/30">
                              {item.badge}
                            </span>
                          )}
                          {item.count > 0 && (
                            <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-rose-500 text-white">
                              {item.count}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Tooltip on collapsed desktop view */}
                      {isCollapsed && (
                        <div className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none shadow-xl z-50 transition-opacity">
                          {item.label}
                        </div>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* 4. Footer Actions: Clean Sign Out */}
        <div className="p-3 border-t border-[#E2E8F0] dark:border-[#334155] bg-slate-50 dark:bg-slate-900/40 shrink-0">
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className={`w-full flex items-center min-h-[40px] ${
              isCollapsed ? 'justify-center px-2' : 'justify-start gap-2.5 px-3'
            } py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition`}
            title="Sign Out"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* =========================================================
          DESKTOP FIXED SIDEBAR (1024px and above / lg:flex)
          Expanded: w-[260px] | Collapsed: w-[76px]
          ========================================================= */}
      <aside
        className={`hidden lg:flex flex-col fixed top-16 sm:top-20 left-0 bottom-0 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] border-r border-[#E2E8F0] dark:border-[#334155] z-30 transition-all duration-300 ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        {/* Small Icon Toggle Button at the end of the sidebar edge */}
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex absolute -right-3.5 top-5 w-7 h-7 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] shadow-md items-center justify-center text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 hover:scale-110 active:scale-95 transition-all z-40 cursor-pointer"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" />
            )}
          </button>
        )}

        {renderContent(false)}
      </aside>

      {/* =========================================================
          TABLET & MOBILE SLIDE-IN DRAWER (Below 1024px / lg:hidden)
          Hidden by default, slides in from left on trigger
          ========================================================= */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[1200] lg:hidden flex">
          {/* Backdrop with dark blur */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Slide-in drawer container */}
          <div className="relative w-[280px] max-w-[85vw] h-full z-10 flex flex-col shadow-2xl animate-in slide-in-from-left duration-300 bg-white dark:bg-[#0F172A] pt-[max(0rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {renderContent(true)}
          </div>
        </div>
      )}
    </>
  );
}

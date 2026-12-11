import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Building2, Shield } from 'lucide-react';

const PORTALS = [
  { key: 'citizen', label: 'Citizen', path: '/citizen/login', query: '/login?role=citizen', icon: User },
  { key: 'local', label: 'Panchayat', path: '/local/login', query: '/login?role=local', icon: Building2 },
  { key: 'admin', label: 'Super Admin', path: '/admin/login', query: '/login?role=admin', icon: Shield },
];

export function PortalSwitcher({ currentRole = 'citizen', onSelectRole }) {
  const location = useLocation();
  const isGenericLogin = location.pathname === '/login';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5 px-0.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Select Portal Access
        </span>
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
          3 Role Interfaces
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800">
        {PORTALS.map((portal) => {
          const Icon = portal.icon;
          const isActive = currentRole === portal.key;
          const target = isGenericLogin ? portal.query : portal.path;

          if (onSelectRole) {
            return (
              <button
                key={portal.key}
                type="button"
                onClick={() => onSelectRole(portal.key)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all text-center select-none ${
                  isActive
                    ? 'bg-white dark:bg-[#111827] text-primary-600 dark:text-primary-400 shadow-sm border border-slate-200/80 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{portal.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={portal.key}
              to={target}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all text-center select-none ${
                isActive
                  ? 'bg-white dark:bg-[#111827] text-primary-600 dark:text-primary-400 shadow-sm border border-slate-200/80 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{portal.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

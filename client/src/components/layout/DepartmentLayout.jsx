import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { OfflineBanner } from '../issues/OfflineBanner';
import { Building2, CheckCircle2, AlertOctagon, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function DepartmentLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      <OfflineBanner />
      <Navbar />

      {/* Staff Subheader banner */}
      <div className="pt-16 bg-slate-100 dark:bg-[#111827] text-slate-800 dark:text-white px-4 py-3 border-b border-[#E2E8F0] dark:border-[#334155]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Department Operations Center
            </span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {user?.department || 'Public Works Department (PWD)'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <span>SLA Target: &lt; 24h</span>
          </div>
        </div>
      </div>

      <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 xl:p-10">
        <Outlet />
      </main>
    </div>
  );
}

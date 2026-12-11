import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { OfflineBanner } from '../issues/OfflineBanner';
import { Landmark, ShieldCheck, MapPin, PhoneCall } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function PanchayatLayout() {
  const { user } = useAuth();

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      <OfflineBanner />
      <Navbar />

      {/* Grama Panchayath Subheader banner */}
      <div className="w-full bg-blue-50 dark:bg-[#111827] text-slate-800 dark:text-white px-4 py-3 border-b border-[#E2E8F0] dark:border-[#334155] shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white">
              <Landmark className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Grama Panchayath Public Service & Grievance Portal
              </span>
              <span className="mx-2 text-blue-400 dark:text-blue-500">•</span>
              <span className="text-slate-900 dark:text-white font-bold">
                {user?.panchayatName || 'Kengeri Grama Panchayath'}
              </span>
              <span className="text-blue-600 dark:text-blue-300 text-[11px] ml-1">({user?.designation || 'PDO & Secretary'})</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-blue-700 dark:text-blue-200">
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>GP Helpdesk: 080-28435112</span>
            </span>
          </div>
        </div>
      </div>

      <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 xl:p-10">
        <Outlet />
      </main>
    </div>
  );
}

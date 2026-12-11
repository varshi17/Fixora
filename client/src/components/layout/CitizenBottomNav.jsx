import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  FileText,
  Plus,
  Award,
  User
} from 'lucide-react';

export function CitizenBottomNav() {
  const navClass = ({ isActive }) =>
    `flex flex-col items-center justify-center flex-1 h-full py-1 transition-all duration-200 select-none ${
      isActive
        ? 'text-primary-600 dark:text-primary-400 font-bold scale-[1.02]'
        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium'
    }`;

  return (
    <nav
      aria-label="Citizen bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl border-t border-[#E2E8F0] dark:border-[#334155] pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <div className="flex items-center justify-around h-16 px-2 relative max-w-lg mx-auto">
        {/* 1. Home */}
        <NavLink to="/citizen/dashboard" className={navClass} end>
          <Home className="w-5 h-5 stroke-[2.2]" />
          <span className="text-[11px] mt-1 leading-none">Home</span>
        </NavLink>

        {/* 2. My Issues */}
        <NavLink to="/citizen/reports" className={navClass}>
          <FileText className="w-5 h-5 stroke-[2.2]" />
          <span className="text-[11px] mt-1 leading-none">My Issues</span>
        </NavLink>

        {/* 3. Center Prominent Report Action */}
        <div className="relative -top-4 flex flex-col items-center px-1">
          <NavLink
            to="/citizen/report"
            className={({ isActive }) =>
              `w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-200 active:scale-95 ${
                isActive
                  ? 'bg-primary-700 text-white ring-4 ring-primary-100 dark:ring-primary-950'
                  : 'bg-primary-600 hover:bg-primary-700 text-white shadow-primary/30 ring-4 ring-white dark:ring-[#111827]'
              }`
            }
            aria-label="Report new civic issue"
          >
            <Plus className="w-6 h-6 stroke-[2.8]" />
          </NavLink>
          <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400 mt-1 leading-none">
            Report
          </span>
        </div>

        {/* 4. Rewards */}
        <NavLink to="/citizen/rewards" className={navClass}>
          <Award className="w-5 h-5 stroke-[2.2]" />
          <span className="text-[11px] mt-1 leading-none">Rewards</span>
        </NavLink>

        {/* 5. Profile */}
        <NavLink to="/citizen/profile" className={navClass}>
          <User className="w-5 h-5 stroke-[2.2]" />
          <span className="text-[11px] mt-1 leading-none">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
}

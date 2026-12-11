import React from 'react';
import { motion } from 'framer-motion';

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'teal',
  trend,
  className = ''
}) {
  const colorMap = {
    teal: {
      bg: 'bg-teal-50 dark:bg-teal-950/40',
      text: 'text-teal-700 dark:text-teal-400',
      border: 'border-teal-200 dark:border-teal-800'
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      text: 'text-amber-700 dark:text-amber-400',
      border: 'border-amber-200 dark:border-amber-800'
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/40',
      text: 'text-blue-700 dark:text-blue-400',
      border: 'border-blue-200 dark:border-blue-800'
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      text: 'text-emerald-700 dark:text-emerald-400',
      border: 'border-emerald-200 dark:border-emerald-800'
    },
    rose: {
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      text: 'text-rose-700 dark:text-rose-400',
      border: 'border-rose-200 dark:border-rose-800'
    }
  };

  const scheme = colorMap[color] || colorMap.teal;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`p-3.5 sm:p-5 lg:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-card relative overflow-hidden flex flex-col justify-between min-w-0 ${className}`}
    >
      <div className="flex items-start justify-between gap-2.5 sm:gap-3 min-w-0">
        <div className="space-y-1 min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
            {title}
          </p>
          <div className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight font-mono truncate">
            {value}
          </div>
          {subtitle && (
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium truncate pt-0.5">{subtitle}</p>
          )}
          {trend && (
            <span className="inline-block mt-1 text-[11px] sm:text-xs font-bold text-emerald-600 dark:text-emerald-400 truncate">
              {trend}
            </span>
          )}
        </div>
        {Icon && (
          <div className={`p-2.5 sm:p-3 rounded-xl border ${scheme.bg} ${scheme.text} ${scheme.border} shrink-0`}>
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

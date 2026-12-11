import React from 'react';
import { formatDate } from '../../utils/formatters';
import { CheckCircle2, Clock, Wrench, UserCheck, AlertTriangle } from 'lucide-react';

const statusIcons = {
  PENDING: Clock,
  ASSIGNED: UserCheck,
  IN_PROGRESS: Wrench,
  RESOLVED: CheckCircle2,
  REJECTED: AlertTriangle
};

const statusColors = {
  PENDING: 'bg-amber-500 text-white',
  ASSIGNED: 'bg-indigo-500 text-white',
  IN_PROGRESS: 'bg-blue-500 text-white',
  RESOLVED: 'bg-emerald-500 text-white',
  REJECTED: 'bg-rose-500 text-white'
};

export function Timeline({ items = [] }) {
  if (!items || items.length === 0) {
    return <p className="text-xs text-slate-500">No timeline history recorded.</p>;
  }

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
      {items.map((item, idx) => {
        const Icon = statusIcons[item.status] || Clock;
        const colorClass = statusColors[item.status] || 'bg-slate-500 text-white';

        return (
          <div key={idx} className="relative group">
            {/* Dot marker */}
            <div
              className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-slate-900 shadow-sm ${colorClass}`}
            >
              <Icon className="w-3 h-3" />
            </div>

            {/* Content */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between flex-wrap gap-1">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {item.title}
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {formatDate(item.timestamp)}
                </span>
              </div>
              {item.description && (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              )}
              {item.actor && (
                <div className="mt-2 text-[11px] font-medium text-teal-600 dark:text-teal-400">
                  By: {item.actor}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

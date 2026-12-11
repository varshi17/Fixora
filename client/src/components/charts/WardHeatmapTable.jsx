import React from 'react';
import { Badge } from '../ui/Badge';

export function WardHeatmapTable({ data = [] }) {
  const getHotspotBadge = (level) => {
    switch (level) {
      case 'Critical':
        return <Badge variant="danger" size="xs">Critical Load</Badge>;
      case 'High':
        return <Badge variant="accent" size="xs">High Load</Badge>;
      case 'Medium':
        return <Badge variant="info" size="xs">Moderate</Badge>;
      default:
        return <Badge variant="success" size="xs">Stable</Badge>;
    }
  };

  return (
    <div className="space-y-3">
      {/* Mobile Card View (< md) */}
      <div className="md:hidden space-y-2.5">
        {data.map((row) => {
          const pct = ((row.resolved / row.totalIssues) * 100).toFixed(0);
          return (
            <div
              key={row.ward}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800 dark:text-slate-200">{row.ward}</span>
                {getHotspotBadge(row.criticalHotspot)}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center pt-1 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Total</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300 font-mono">{row.totalIssues}</span>
                </div>
                <div>
                  <span className="text-[10px] text-amber-500 block uppercase">Pending</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400 font-mono">{row.pending}</span>
                </div>
                <div>
                  <span className="text-[10px] text-emerald-500 block uppercase">Resolved</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">{row.resolved}</span>
                </div>
              </div>
              <div className="pt-1">
                <div className="flex justify-between text-[11px] font-semibold text-slate-500 mb-1">
                  <span>Resolution Rate</span>
                  <span className="font-mono text-primary-600 dark:text-primary-400 font-bold">{pct}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-600 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Table (>= md) */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4">Municipal Ward</th>
              <th className="py-3 px-3">Total Issues</th>
              <th className="py-3 px-3">Pending</th>
              <th className="py-3 px-3">Resolved</th>
              <th className="py-3 px-3">Resolution %</th>
              <th className="py-3 px-4">Hotspot Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
            {data.map((row) => {
              const pct = ((row.resolved / row.totalIssues) * 100).toFixed(0);
              return (
                <tr key={row.ward} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">{row.ward}</td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-400 font-mono">{row.totalIssues}</td>
                  <td className="py-3 px-3 text-amber-600 dark:text-amber-400 font-bold font-mono">{row.pending}</td>
                  <td className="py-3 px-3 text-emerald-600 dark:text-emerald-400 font-bold font-mono">{row.resolved}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary-600 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono">{pct}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{getHotspotBadge(row.criticalHotspot)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

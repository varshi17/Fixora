import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import {
  MapPin,
  Users,
  Search,
  User,
  AlertTriangle,
  Flame,
  CheckCircle2
} from 'lucide-react';

export function AdminWardsPage() {
  const [hierarchy, setHierarchy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    adminApi.getLocationHierarchy().then((data) => {
      setHierarchy(data);
      setLoading(false);
    });
  }, []);

  const allWards = [];
  hierarchy?.districts?.[0]?.mandals?.forEach((m) => {
    m.panchayatsWards?.forEach((w) => {
      allWards.push({ ...w, mandalName: m.name });
    });
  });

  const filtered = allWards.filter((w) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      w.name.toLowerCase().includes(q) ||
      w.councilor.toLowerCase().includes(q) ||
      w.mandalName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Municipal Wards & Civic Hotspots</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Ward-level councilors, population density, and vulnerability classifications across Ludhiana.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300 text-xs font-bold border border-primary-200 dark:border-primary-800">
          {filtered.length} Wards Active
        </span>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by ward name, councilor, or mandal..."
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:ring-primary-500"
        />
      </div>

      {/* Wards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ward) => (
          <Card key={ward.id} className="p-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] space-y-4 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 font-mono">
                  {ward.mandalName}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{ward.name}</h3>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  ward.criticalLevel === 'High'
                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                    : ward.criticalLevel === 'Medium'
                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                    : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                }`}
              >
                {ward.criticalLevel} Vulnerability
              </span>
            </div>

            <div className="text-xs space-y-2 border-t border-[#E2E8F0] dark:border-[#334155] pt-3 text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Ward Councilor:</span>
                </span>
                <span className="font-bold text-slate-900 dark:text-white">{ward.councilor}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Population:</span>
                </span>
                <span className="font-mono text-primary-600 dark:text-primary-400 font-bold">
                  {ward.population?.toLocaleString()} residents
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

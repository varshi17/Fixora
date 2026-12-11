import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Building,
  Users,
  ChevronRight,
  Landmark,
  Layers,
  ArrowRight
} from 'lucide-react';

export function AdminDistrictsPage() {
  const [hierarchy, setHierarchy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getLocationHierarchy().then((data) => {
      setHierarchy(data);
      setLoading(false);
    });
  }, []);

  const district = hierarchy?.districts?.[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <span>Administrative Location Hierarchy</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Geographic structure: State of {hierarchy?.state || 'Punjab'} &rarr; District of {district?.name || 'Ludhiana'} &rarr; Mandals &rarr; Grama Panchayats & Wards
        </p>
      </div>

      {/* State & District Overview Card */}
      <Card className="p-6 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-[#334155] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800">
              <Landmark className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">Headquarters</span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{district?.name} District Administration</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">State: {hierarchy?.state} • DC Office Complex, Ludhiana</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/admin/mandals"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs transition shadow-sm"
            >
              <span>View Mandals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-700 dark:text-slate-300 pt-2">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] space-y-0.5">
            <span className="text-slate-500 dark:text-slate-400">Sub-Divisions / Mandals</span>
            <p className="text-lg font-bold text-slate-900 dark:text-white font-mono">{district?.mandals?.length || 3}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] space-y-0.5">
            <span className="text-slate-500 dark:text-slate-400">Active Wards</span>
            <p className="text-lg font-bold text-primary-600 dark:text-primary-400 font-mono">24 Wards</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] space-y-0.5">
            <span className="text-slate-500 dark:text-slate-400">Total Urban Population</span>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">1.62 Million</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] space-y-0.5">
            <span className="text-slate-500 dark:text-slate-400">Municipal Jurisdiction</span>
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400 font-mono">310 sq km</p>
          </div>
        </div>
      </Card>

      {/* Mandals Breakdown Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          <span>Sub-Divisions & Mandals Under {district?.name}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {district?.mandals?.map((m) => (
            <Card key={m.id} className="p-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">{m.name}</h4>
                  <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold">Tehsildar: {m.tehsildar}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-[10px] font-mono text-slate-700 dark:text-slate-300">
                  {m.panchayatsWards?.length || 0} Wards
                </span>
              </div>

              <div className="space-y-1.5 border-t border-[#E2E8F0] dark:border-[#334155] pt-3 text-xs text-slate-500 dark:text-slate-400">
                {m.panchayatsWards?.map((w) => (
                  <div key={w.id} className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-700 dark:text-slate-300 truncate max-w-[170px]">{w.name}</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">{w.population?.toLocaleString()} pop</span>
                  </div>
                ))}
              </div>

              <Link
                to="/admin/wards"
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs transition"
              >
                <span>Inspect Wards</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Link } from 'react-router-dom';
import {
  Layers,
  MapPin,
  Users,
  ChevronRight,
  Building
} from 'lucide-react';

export function AdminMandalsPage() {
  const [hierarchy, setHierarchy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getLocationHierarchy().then((data) => {
      setHierarchy(data);
      setLoading(false);
    });
  }, []);

  const mandals = hierarchy?.districts?.[0]?.mandals || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Layers className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <span>Mandals & Sub-Divisions</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Zonal revenue mandals, sub-divisional magistrates, and tehsils in Ludhiana.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {mandals.map((m) => (
          <Card key={m.id} className="p-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] space-y-4 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-mono text-[10px] font-bold border border-primary-200 dark:border-primary-800">
                  {m.id.toUpperCase()}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5">{m.name}</h3>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="text-xs space-y-2 border-t border-[#E2E8F0] dark:border-[#334155] pt-3 text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Tehsildar:</span>
                <span className="font-bold text-slate-900 dark:text-white">{m.tehsildar}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Mapped Wards:</span>
                <span className="font-mono text-primary-600 dark:text-primary-400 font-bold">{m.panchayatsWards?.length || 0} Wards</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Zonal Population:</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  {m.panchayatsWards?.reduce((acc, w) => acc + (w.population || 0), 0).toLocaleString()}
                </span>
              </div>
            </div>

            <Link
              to="/admin/wards"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary-50 hover:bg-primary-100 text-primary-700 dark:bg-primary-950/60 dark:hover:bg-primary-900/60 dark:text-primary-300 font-bold text-xs border border-primary-200 dark:border-primary-800 transition"
            >
              <span>Explore Assigned Wards</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

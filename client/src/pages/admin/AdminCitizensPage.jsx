import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import {
  UserCheck,
  Search,
  Sparkles,
  CheckCircle2,
  ThumbsUp,
  Award,
  Calendar,
  Shield,
  Download,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminCitizensPage() {
  const [citizens, setCitizens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getCitizens();
      setCitizens(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggle = (id) => {
    setCitizens((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' } : c
      )
    );
    toast.success('Citizen account status toggled');
  };

  const filtered = citizens.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      (c.ward && c.ward.toLowerCase().includes(q)) ||
      (c.mandal && c.mandal.toLowerCase().includes(q))
    );
  });

  const totalComplaintsSum = citizens.reduce((sum, c) => sum + (c.totalComplaints || c.stats?.totalReports || 0), 0);
  const totalPointsSum = citizens.reduce((sum, c) => sum + (c.civicPoints || c.stats?.civicPoints || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <UserCheck className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Citizen Directory & Community Vigilance Roster</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Verified resident participation, civic reward points, and crowdsourced hazard reporting records.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-800 dark:text-primary-300 text-xs sm:text-sm font-bold border border-primary-200 dark:border-primary-800 font-mono">
            {filtered.length} Citizens Enrolled
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider block">Citizens Enrolled</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">{citizens.length}</p>
          <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 block">Demographic verified</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-amber-500 uppercase tracking-wider block">Civic Points Awarded</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">{totalPointsSum.toLocaleString()} pts</p>
          <span className="text-xs font-semibold text-slate-400 block">Civic gamification rewards</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-blue-500 uppercase tracking-wider block">Reports Contributed</span>
          <p className="text-2xl sm:text-3xl font-black text-blue-500 font-mono">{totalComplaintsSum}</p>
          <span className="text-xs font-semibold text-blue-400 block">Geo-tagged submissions</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-emerald-600 uppercase tracking-wider block">Avg Citizen Rating</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">4.8 / 5.0</p>
          <span className="text-xs font-semibold text-emerald-600 block">High public confidence</span>
        </div>
      </div>

      {/* Search Bar */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by citizen name, ward, or mandal..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
      </Card>

      {/* Citizens Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cit) => {
          const reports = cit.totalComplaints || cit.stats?.totalReports || 0;
          const resolved = cit.resolvedComplaints || cit.stats?.resolved || 0;
          const points = cit.civicPoints || cit.stats?.civicPoints || 850;
          const confirmations = cit.confirmationsCount || 12;

          return (
            <Card key={cit.id} className="p-5 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={cit.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
                    alt={cit.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-primary-500 shadow-sm shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">{cit.name}</h3>
                    <p className="text-xs text-slate-500 truncate max-w-[170px]">{cit.ward || 'Ward 12'}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    cit.status === 'ACTIVE'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {cit.status || 'ACTIVE'}
                </span>
              </div>

              {/* Citizen Contribution Stats */}
              <div className="text-xs sm:text-sm space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Complaints Filed:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {reports} Total ({resolved} Resolved)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Peer Confirmations:</span>
                  <span className="font-mono font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{confirmations} Confirmed</span>
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Civic Rewards & Points:</span>
                  <span className="font-mono font-bold text-amber-500 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{points} pts</span>
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Registration Date:</span>
                  <span className="text-slate-400 font-mono text-xs">{cit.registrationDate || '2026-03-15'}</span>
                </div>
              </div>

              <div className="pt-1">
                <button
                  onClick={() => handleToggle(cit.id)}
                  className={`w-full py-2 px-3 rounded-xl font-bold text-xs sm:text-sm transition ${
                    cit.status === 'ACTIVE'
                      ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  {cit.status === 'ACTIVE' ? 'Suspend Citizen Account' : 'Reactivate Account'}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

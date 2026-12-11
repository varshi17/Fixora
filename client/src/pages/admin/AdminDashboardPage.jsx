import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { issueApi } from '../../api/issueApi';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  Users,
  Building2,
  Landmark,
  Layers,
  MapPin,
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Activity,
  Flame,
  Search,
  Download,
  Calendar,
  Grid
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import toast from 'react-hot-toast';

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [summaryData, setSummaryData] = useState(null);
  const [issues, setIssues] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [trendRange, setTrendRange] = useState('monthly'); // 'daily' | 'weekly' | 'monthly' | 'yearly'

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [sum, allIssues, logs] = await Promise.all([
        adminApi.getDashboardSummary(),
        adminApi.getAllIssues(),
        adminApi.getAuditLogs()
      ]);
      setSummaryData(sum);
      setIssues(allIssues);
      setAuditLogs(logs);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading || !summaryData) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs sm:text-sm text-slate-500 font-bold">Loading Super Admin Central Command Centre...</p>
      </div>
    );
  }

  const { kpis, trendSeries, categoryDistribution, resolutionStatus, departmentPerformance, geographicalHotspots, underperformingDepartments } = summaryData;
  const criticalIssues = issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED');

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-950 via-[#0B132B] to-slate-900 border border-slate-800 text-white shadow-soft">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs font-black uppercase tracking-wider border border-primary-500/30 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Central Governance Command</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-bold">
                Ludhiana District & Directorate of Panchayats
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-xs">
              Welcome, Dr. Pooja Malhotra, IAS
            </h1>
            <p className="text-xs sm:text-sm text-slate-200">
              Supervising 24 Wards, 7 Panchayats & 6 Civic Departments • <span className="text-emerald-400 font-semibold">AI Auto-Triage & Dispatch Engine Active</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <Link
              to="/admin/issues"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs sm:text-sm transition shadow-sm"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Complaints Desk</span>
            </Link>

            <Link
              to="/admin/ai-monitoring"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm transition shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Telemetry</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Critical Alert Notice */}
      {criticalIssues.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-950/70 border border-rose-800 text-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-soft">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-xs sm:text-sm space-y-1">
              <span className="font-black text-white uppercase tracking-wider block">
                {criticalIssues.length} Critical P0 Grievances Active Citywide
              </span>
              <p className="text-rose-300">
                Automated AI emergency protocol active. 4-hour SLA targets assigned to Zonal Field Engineers.
              </p>
            </div>
          </div>
          <Link
            to="/admin/issues?priority=CRITICAL"
            className="w-full sm:w-auto text-center px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shrink-0"
          >
            Inspect P0 Hazards &rarr;
          </Link>
        </div>
      )}

      {/* 3. Eight Primary Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-3">
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Citizens</span>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">{kpis.totalCitizens.toLocaleString()}</p>
          <span className="text-[11px] font-semibold text-emerald-600 block">+14% month</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Officials</span>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">{kpis.totalOfficials}</p>
          <span className="text-[11px] font-semibold text-primary-600 dark:text-primary-400 block">Zonal staff</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Bodies/Wards</span>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">{kpis.totalPanchayatsWards}</p>
          <span className="text-[11px] font-semibold text-slate-400 block">Demarcated</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Departments</span>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">{kpis.totalDepartments}</p>
          <span className="text-[11px] font-semibold text-purple-600 block">Integrated</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Filed</span>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">{kpis.totalComplaints}</p>
          <span className="text-[11px] font-semibold text-slate-400 block">Platform lifetime</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">Resolved</span>
          <p className="text-xl sm:text-2xl font-black text-emerald-600 font-mono">{kpis.resolvedComplaints}</p>
          <span className="text-[11px] font-semibold text-emerald-600 block">89.4% Verified</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-wider block">Pending</span>
          <p className="text-xl sm:text-2xl font-black text-amber-500 font-mono">{kpis.pendingComplaints}</p>
          <span className="text-[11px] font-semibold text-slate-400 block">Under review</span>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs font-bold text-rose-500 uppercase tracking-wider block">Critical P0</span>
          <p className="text-xl sm:text-2xl font-black text-rose-500 font-mono">{kpis.criticalComplaints}</p>
          <span className="text-[11px] font-semibold text-rose-400 block">&lt; 4hr Target</span>
        </div>
      </div>

      {/* 4. Navigation Shortcut Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Link
          to="/admin/users"
          className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-primary-500 transition flex items-center gap-2.5 shadow-soft group"
        >
          <div className="p-2 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition">
            <Users className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Users</h4>
            <p className="text-[11px] text-slate-400 truncate">Directory</p>
          </div>
        </Link>

        <Link
          to="/admin/panchayats"
          className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-primary-500 transition flex items-center gap-2.5 shadow-soft group"
        >
          <div className="p-2 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition">
            <Landmark className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Panchayats</h4>
            <p className="text-[11px] text-slate-400 truncate">Local Bodies</p>
          </div>
        </Link>

        <Link
          to="/admin/officials"
          className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-blue-500 transition flex items-center gap-2.5 shadow-soft group"
        >
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-105 transition">
            <Building2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Officials</h4>
            <p className="text-[11px] text-slate-400 truncate">Cadre Mgmt</p>
          </div>
        </Link>

        <Link
          to="/admin/departments"
          className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-purple-500 transition flex items-center gap-2.5 shadow-soft group"
        >
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500 group-hover:scale-105 transition">
            <Layers className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Departments</h4>
            <p className="text-[11px] text-slate-400 truncate">6 Civic Wings</p>
          </div>
        </Link>

        <Link
          to="/admin/ai-monitoring"
          className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-amber-500 transition flex items-center gap-2.5 shadow-soft group"
        >
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 group-hover:scale-105 transition">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">AI Telemetry</h4>
            <p className="text-[11px] text-slate-400 truncate">Vision Triage</p>
          </div>
        </Link>

        <Link
          to="/admin/districts"
          className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-primary-500 transition flex items-center gap-2.5 shadow-soft group"
        >
          <div className="p-2 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition">
            <Building2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Jurisdictions</h4>
            <p className="text-[11px] text-slate-400 truncate">Districts & Mandals</p>
          </div>
        </Link>
      </div>

      {/* 5. Charts Grid A & B: Complaint Trends + Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* A. Complaint Trends with Filter */}
        <Card className="lg:col-span-2 p-5 sm:p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Platform Grievance Inflow & Resolution Velocity
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">Citizen filings vs verified municipal resolutions</p>
            </div>

            {/* Timeframe selector tabs */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 self-start text-xs font-bold">
              {['daily', 'weekly', 'monthly', 'yearly'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTrendRange(t)}
                  className={`px-2.5 py-1 rounded-lg capitalize transition ${
                    trendRange === t
                      ? 'bg-primary-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendSeries[trendRange]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="received" name="Received" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRec)" />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* B. Category Distribution */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Category Distribution
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">Citizen complaint classification</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 pt-1 text-xs">
            {categoryDistribution.slice(0, 4).map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{cat.name}</span>
                </div>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{cat.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 6. Charts Grid C & D: Department Performance + Resolution Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* D. Department Performance */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Department Efficiency & SLA Benchmarks
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">Total assigned complaints vs on-time delivery</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentPerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="code" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Bar dataKey="totalAssigned" name="Assigned" fill="#0284c7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* E. Geographical Hotspots (Ward-wise / Mandal-wise) */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Geographical Ward Hotspots
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">Critical concentration by municipal ward</p>
            </div>
            <Link to="/admin/panchayats" className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
              Panchayat Directory &rarr;
            </Link>
          </div>

          <div className="space-y-3 pt-1">
            {geographicalHotspots.slice(0, 5).map((hotspot, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-slate-900 dark:text-white">{hotspot.ward}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-500">{hotspot.resolved} / {hotspot.totalIssues}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        hotspot.criticalHotspot === 'Critical'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {hotspot.criticalHotspot}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-600 rounded-full"
                    style={{ width: `${Math.round((hotspot.resolved / hotspot.totalIssues) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 7. Underperforming Departments & Top Panchayats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Underperforming Departments Alert */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-3">
          <div className="flex items-center gap-2 text-rose-600">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Underperforming Departments & Escalation Log
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Monitored for resolution lag exceeding prescribed State Citizen Charter SLAs.
          </p>

          <div className="space-y-2.5 pt-1">
            {underperformingDepartments.map((dept, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-xs sm:text-sm flex items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-rose-950 dark:text-rose-200">{dept.name}</h4>
                  <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">{dept.delayReason}</p>
                  <span className="text-[11px] text-slate-500 font-mono mt-0.5 block">Avg delay: +{dept.pendingDaysAvg} days</span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold text-xs shrink-0">
                  {dept.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Admin Activities / Audit Trail */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
              <Activity className="w-5 h-5" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Central Platform Audit Trail
              </h3>
            </div>
            <Link to="/admin/audit-logs" className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
              View All Logs &rarr;
            </Link>
          </div>

          <div className="space-y-2.5 pt-1 max-h-56 overflow-y-auto">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{log.actor}</span>
                  <span className="text-slate-400 font-mono text-[11px]">{formatTimeAgo(log.timestamp)}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 font-medium">{log.details || log.action}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 8. Recent Complaints Submissions */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Recently Submitted Complaints Across All 24 Wards</span>
          </h2>
          <Link to="/admin/issues" className="text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 hover:underline">
            Manage Complete Register &rarr;
          </Link>
        </div>

        {/* Mobile Complaints Cards */}
        <div className="md:hidden space-y-3">
          {issues.slice(0, 5).map((issue) => (
            <div
              key={issue.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={issue.photoUrl}
                    alt={issue.title}
                    className="w-12 h-12 rounded-xl object-cover border border-[#E2E8F0] dark:border-[#334155] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs">
                        #{issue.id}
                      </span>
                      <Badge priority={issue.priority} size="xs" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-1 mt-0.5">
                      {issue.title}
                    </h4>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedIssue(issue)}
                  className="px-2.5 py-1.5 rounded-lg bg-primary-50 hover:bg-primary-100 dark:bg-primary-950 dark:hover:bg-primary-900 text-primary-700 dark:text-primary-300 font-bold text-xs shrink-0"
                >
                  Inspect
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080D1A] p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="truncate max-w-[150px]">{issue.ward || 'Ward 12'}</span>
                <span className="font-bold text-slate-700 dark:text-slate-300">Dept: {issue.deptCode || 'PWD'}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {issue.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Complaints Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
          <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-[#E2E8F0] dark:border-[#334155]">
              <tr>
                <th className="py-3.5 px-4">Ticket</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Ward / Mandal</th>
                <th className="py-3.5 px-4">Assigned Authority</th>
                <th className="py-3.5 px-4">AI Priority</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {issues.slice(0, 5).map((issue) => (
                <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/60 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={issue.photoUrl}
                        alt={issue.title}
                        className="w-10 h-10 rounded-xl object-cover border border-[#E2E8F0] dark:border-[#334155] shrink-0"
                      />
                      <div>
                        <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs sm:text-sm">
                          #{issue.id}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                          {issue.title}
                        </h4>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs">
                      {issue.category}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[160px] truncate">
                    {issue.ward || 'Ward 12'}
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white">
                    {issue.deptCode || 'PWD'}
                  </td>

                  <td className="py-3.5 px-4">
                    <Badge priority={issue.priority} size="xs" />
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {issue.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedIssue(issue)}
                      className="px-3 py-1.5 rounded-lg bg-primary-50 hover:bg-primary-100 dark:bg-primary-950 dark:hover:bg-primary-900 text-primary-700 dark:text-primary-300 font-bold text-xs"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
      />
    </div>
  );
}

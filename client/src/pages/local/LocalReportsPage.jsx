import React, { useState, useEffect } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Award,
  Download,
  Printer,
  Calendar,
  Filter,
  Users,
  HardHat,
  Star
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalReportsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [dateRange, setDateRange] = useState('6_months');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  useEffect(() => {
    departmentApi.getReportsAnalytics().then((data) => {
      setAnalytics(data);
      setLoading(false);
    });
  }, []);

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Complaint_ID,Category,Ward,Priority,Status,Resolution_Hours,Citizen_Rating\n' +
      'FIX-2026-1082,Potholes,Ward 12,CRITICAL,IN_PROGRESS,18.5,4.8\n' +
      'FIX-2026-1075,Garbage,Ward 7,HIGH,RESOLVED,16.2,4.9\n' +
      'FIX-2026-1064,Streetlights,Ward 15,HIGH,ASSIGNED,21.0,4.7\n' +
      'FIX-2026-1051,Drainage,Ward 4,CRITICAL,SUBMITTED,4.0,5.0\n' +
      'FIX-2026-1044,Waterlogging,Ward 1,HIGH,IN_PROGRESS,14.5,4.6\n' +
      'FIX-2026-1029,Drainage,Ward 12,MEDIUM,RESOLVED,12.0,4.8\n';

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Fixora_Ward12_Resolution_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Downloaded Ward 12 Civic Resolution Performance CSV!');
  };

  const handlePrint = () => {
    window.print();
  };

  const kpi = analytics?.kpi || {
    total: 148,
    resolutionRate: '89.4%',
    avgResolutionHours: '18.4 hrs',
    pendingComplaints: 16,
    criticalComplaints: 2,
    citizenSatisfaction: '4.7 / 5.0'
  };

  const monthlyTrends = analytics?.monthlyTrends || [];
  const categoryDistribution = analytics?.categoryDistribution || [];
  const wardPerformance = analytics?.wardPerformance || [];
  const workerLeaderboard = analytics?.workerLeaderboard || [];

  const priorityData = [
    { name: 'Critical (P0)', count: 4, fill: '#ef4444' },
    { name: 'High (P1)', count: 18, fill: '#f97316' },
    { name: 'Medium (P2)', count: 26, fill: '#f59e0b' },
    { name: 'Low (P3)', count: 14, fill: '#10b981' }
  ];

  const deptComparison = [
    { name: 'PWD Roads', avgHours: 18.4, target: 24 },
    { name: 'Sanitation', avgHours: 14.2, target: 18 },
    { name: 'Streetlights', avgHours: 21.5, target: 24 },
    { name: 'Drainage', avgHours: 19.8, target: 24 },
    { name: 'Water Board', avgHours: 11.2, target: 12 }
  ];

  return (
    <div className="space-y-6 print:p-0">
      {/* 1. Header with Export & Print buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Civic Resolution Performance & SLA Analytics</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Statistical breakdown of resolution turnaround times, citizen satisfaction, and ward benchmarks.
          </p>
        </div>

        <div className="flex items-center gap-2 print:hidden">
          <Button
            variant="outline"
            size="sm"
            icon={Printer}
            onClick={handlePrint}
            className="text-xs font-bold"
          >
            Print Report
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={Download}
            onClick={handleExportCSV}
            className="text-xs font-bold"
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* 2. Filter Bar */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] flex flex-wrap items-center justify-between gap-3 shadow-soft print:hidden">
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="font-bold text-slate-500 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-primary-600" />
            <span>Time Range:</span>
          </span>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="p-1.5 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="30_days">Past 30 Days</option>
            <option value="6_months">Past 6 Months</option>
            <option value="1_year">Full Year 2026</option>
          </select>

          <span className="font-bold text-slate-500 ml-2">Category:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="p-1.5 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="ALL">All Categories</option>
            <option value="Potholes">Potholes</option>
            <option value="Garbage">Garbage</option>
            <option value="Streetlights">Streetlights</option>
            <option value="Drainage">Drainage</option>
            <option value="Waterlogging">Waterlogging</option>
          </select>
        </div>

        <span className="text-xs text-slate-400 font-mono">
          Audit Period: 01 Jun 2026 – 04 Nov 2026
        </span>
      </Card>

      {/* 3. Six Master KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 block">Total Complaints</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono mt-0.5">{kpi.total}</p>
          <span className="text-xs font-semibold text-primary-600 block">All wards logged</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 block">Resolution Rate</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono mt-0.5">{kpi.resolutionRate}</p>
          <span className="text-xs font-semibold text-emerald-600 block">+4.2% from last qtr</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 block">Avg Resolution Time</span>
          <p className="text-2xl sm:text-3xl font-black text-primary-600 dark:text-primary-400 font-mono mt-0.5">{kpi.avgResolutionHours}</p>
          <span className="text-xs font-semibold text-slate-400 block">Target &lt; 24.0h</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-500 block">Pending Complaints</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 font-mono mt-0.5">{kpi.pendingComplaints}</p>
          <span className="text-xs font-semibold text-amber-500 block">In work order queue</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-500 block">Critical P0 Active</span>
          <p className="text-2xl sm:text-3xl font-black text-rose-500 font-mono mt-0.5">{kpi.criticalComplaints}</p>
          <span className="text-xs font-semibold text-rose-400 block">4-Hour SLA Target</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 block">Citizen Rating</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 font-mono mt-0.5 flex items-center gap-1">
            <Star className="w-5 h-5 fill-amber-500" />
            <span>4.7</span>
          </p>
          <span className="text-xs font-semibold text-slate-400 block">Based on 320 reviews</span>
        </div>
      </div>

      {/* 4. Charts: Monthly Trends & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Monthly Intake vs Verified Resolution</h3>
            <span className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400">6 Months Trend</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="received" name="Received" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRec)" />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Category Distribution</h3>
            <span className="text-xs font-mono font-bold text-emerald-600">Active Intake</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 h-64">
            <div className="w-48 h-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="count"
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`c-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {categoryDistribution.map((cat) => (
                <div key={cat.name} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-600 dark:text-slate-300 font-medium truncate">{cat.name}:</span>
                  <span className="font-bold font-mono text-slate-900 dark:text-white">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* 5. Charts: Ward-wise complaints & Resolution Time Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ward-Wise Complaints & Compliance</h3>
            <span className="text-xs font-mono font-bold text-primary-500">Zonal Distribution</span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wardPerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="ward" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="received" name="Complaints Received" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar dataKey="resolved" name="Complaints Resolved" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Department Resolution Speed vs SLA Target</h3>
            <span className="text-xs font-mono font-bold text-amber-500">Hours Taken</span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptComparison} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="avgHours" name="Actual Avg Hours" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Mandatory SLA Target (h)" fill="#94a3b8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* 6. Field Worker Leaderboard Table */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HardHat className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          <span>Top Performing Field Workers (Ward 12 Roster)</span>
        </h3>

        {/* Mobile Field Worker Leaderboard Cards */}
        <div className="md:hidden space-y-2.5">
          {workerLeaderboard.map((w, idx) => (
            <div
              key={w.name}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{w.name}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{w.designation}</p>
                </div>
                <span className="font-mono font-bold text-xs text-primary-600 dark:text-primary-400">
                  Rank #{idx + 1}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                <span className="font-mono font-bold text-emerald-600">{w.completed} Fixes</span>
                <span className="flex items-center gap-1 font-bold text-amber-500 font-mono text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span>{w.rating} / 5.0</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-[#080D1A] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-[#334155]">
              <tr>
                <th className="py-3 px-4">Technician Name</th>
                <th className="py-3 px-4">Specialization</th>
                <th className="py-3 px-4">Completed Repairs</th>
                <th className="py-3 px-4">Citizen Feedback Rating</th>
                <th className="py-3 px-4 text-right">Performance Rank</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#334155] font-medium">
              {workerLeaderboard.map((w, idx) => (
                <tr key={w.name} className="hover:bg-slate-50 dark:hover:bg-[#080D1A]/50">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                    {w.name}
                  </td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">{w.designation}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-600">{w.completed} Fixes</td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 font-bold text-amber-500 font-mono">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{w.rating} / 5.0</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-primary-600 dark:text-primary-400">
                    Rank #{idx + 1}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

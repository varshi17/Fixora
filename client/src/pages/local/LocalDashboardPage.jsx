import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { departmentApi } from '../../api/departmentApi';
import { panchayatApi } from '../../api/panchayatApi';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import { Link, useNavigate } from 'react-router-dom';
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
  Building2,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Users,
  HardHat,
  ArrowRight,
  TrendingUp,
  MapPin,
  Sparkles,
  ShieldAlert,
  Calendar,
  Activity,
  PlusCircle,
  FileText,
  Radio,
  Download,
  CheckSquare,
  Landmark,
  FolderKanban,
  ClipboardList
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [issues, setIssues] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedWard, setSelectedWard] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [trendRange, setTrendRange] = useState('monthly'); // 'daily' | 'weekly' | 'monthly'

  // Resolution Proof Modal
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [activeTicketForProof, setActiveTicketForProof] = useState(null);
  const [proofPhotoUrl, setProofPhotoUrl] = useState('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800');
  const [proofRemarks, setProofRemarks] = useState('');
  const [submittingProof, setSubmittingProof] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [dash, issueList, projectList] = await Promise.all([
        departmentApi.getDashboardSummary(),
        departmentApi.getIssues(),
        panchayatApi.getProjects()
      ]);
      setDashboardData(dash);
      setIssues(issueList);
      setProjects(projectList);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (issueId, newStatus) => {
    if (newStatus === 'RESOLVED') {
      const target = issues.find((i) => i.id === issueId);
      setActiveTicketForProof(target);
      setProofPhotoUrl('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800');
      setProofRemarks('Work completed according to municipal standards and site inspected.');
      setProofModalOpen(true);
      return;
    }

    try {
      await departmentApi.updateStatus(issueId, {
        status: newStatus,
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: `Status updated to ${newStatus} by Zonal Control Cell`
      });
      toast.success(`Complaint #${issueId} status updated to ${newStatus}`);
      loadData();
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleSubmitProof = async () => {
    if (!proofRemarks.trim()) {
      toast.error('Please add resolution remarks.');
      return;
    }
    setSubmittingProof(true);
    try {
      await departmentApi.resolveIssue(activeTicketForProof.id, {
        proofPhotoUrl,
        remarks: proofRemarks,
        officerName: user?.name || 'Er. Rajesh Verma',
        completionDate: new Date().toISOString()
      });
      toast.success(`Complaint #${activeTicketForProof.id} marked RESOLVED with proof!`);
      setProofModalOpen(false);
      setActiveTicketForProof(null);
      loadData();
    } finally {
      setSubmittingProof(false);
    }
  };

  // Trend data variations for daily, weekly, monthly
  const trendDataMap = {
    daily: [
      { name: 'Mon', received: 12, resolved: 9 },
      { name: 'Tue', received: 18, resolved: 14 },
      { name: 'Wed', received: 15, resolved: 17 },
      { name: 'Thu', received: 22, resolved: 18 },
      { name: 'Fri', received: 26, resolved: 21 },
      { name: 'Sat', received: 14, resolved: 15 },
      { name: 'Sun', received: 9, resolved: 8 }
    ],
    weekly: [
      { name: 'Wk 1', received: 48, resolved: 42 },
      { name: 'Wk 2', received: 62, resolved: 55 },
      { name: 'Wk 3', received: 54, resolved: 51 },
      { name: 'Wk 4', received: 71, resolved: 66 }
    ],
    monthly: [
      { name: 'Jun', received: 84, resolved: 76 },
      { name: 'Jul', received: 110, resolved: 98 },
      { name: 'Aug', received: 142, resolved: 128 },
      { name: 'Sep', received: 135, resolved: 122 },
      { name: 'Oct', received: 165, resolved: 149 },
      { name: 'Nov', received: 148, resolved: 132 }
    ]
  };

  // Category Donut Data
  const categoryData = [
    { name: 'Potholes', count: 42, color: '#2563EB' },
    { name: 'Garbage', count: 35, color: '#16A34A' },
    { name: 'Streetlights', count: 28, color: '#F59E0B' },
    { name: 'Drainage', count: 24, color: '#4F46E5' },
    { name: 'Waterlogging', count: 12, color: '#38BDF8' },
    { name: 'Water supply', count: 7, color: '#818CF8' }
  ];

  // Priority Distribution Data
  const priorityDistribution = [
    { name: 'Critical (P0)', count: 4, fill: '#ef4444' },
    { name: 'High (P1)', count: 18, fill: '#f97316' },
    { name: 'Medium (P2)', count: 26, fill: '#f59e0b' },
    { name: 'Low (P3)', count: 14, fill: '#10b981' }
  ];

  const criticalIssues = issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED');
  const stats = dashboardData?.stats;

  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good morning';
    if (hr < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-950 via-[#0B132B] to-slate-900 border border-slate-800 text-white shadow-soft">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs font-black uppercase tracking-wider border border-primary-500/30 flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                <span>Baddowal Grama Panchayat</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-bold">
                Ludhiana West Mandal • Ludhiana District
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-xs">
              {getGreeting()}, {user?.name || 'Er. Rajesh Verma'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200">
              Role: <strong className="text-white font-bold">{user?.designation || 'Panchayat Secretary (Sachiv / PDO)'}</strong> • Ward Scope: <span className="text-white font-semibold">{user?.ward || 'Ward 12 - Model Town Market'}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Ward/Village Selector */}
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/20 text-xs sm:text-sm">
              <span className="text-primary-300 font-bold text-xs">Ward Scope:</span>
              <select
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
                className="bg-transparent text-white font-bold text-xs sm:text-sm outline-hidden cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900 text-white">All 8 Wards</option>
                <option value="Ward 1" className="bg-slate-900 text-white">Ward 1 - Gurdwara Sahib</option>
                <option value="Ward 2" className="bg-slate-900 text-white">Ward 2 - Market Chowk</option>
                <option value="Ward 3" className="bg-slate-900 text-white">Ward 3 - Govt School</option>
                <option value="Ward 4" className="bg-slate-900 text-white">Ward 4 - Canal Road</option>
                <option value="Ward 5" className="bg-slate-900 text-white">Ward 5 - Health Center</option>
                <option value="Ward 6" className="bg-slate-900 text-white">Ward 6 - Veterinary Hospital</option>
                <option value="Ward 7" className="bg-slate-900 text-white">Ward 7 - South Basti</option>
                <option value="Ward 8" className="bg-slate-900 text-white">Ward 8 - Panchayat Bhawan</option>
              </select>
            </div>

            <Link
              to="/local/complaints"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs transition shadow-sm"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Complaints Desk</span>
            </Link>

            <Link
              to="/local/priority-queue"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Queue</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Critical Alert Notice (If critical issues exist) */}
      {criticalIssues.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 flex items-start gap-3 shadow-sm">
          <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5 animate-pulse" />
          <div className="text-xs space-y-1 flex-1">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="font-black text-rose-950 dark:text-white uppercase tracking-wider">
                {criticalIssues.length} Emergency P0 Hazard(s) Require Immediate Dispatch (&lt; 4hr SLA)
              </span>
              <Link to="/local/priority-queue" className="text-rose-700 dark:text-rose-300 hover:underline font-bold">
                Triage Now &rarr;
              </Link>
            </div>
            <p className="text-rose-800/90 dark:text-rose-300/90 leading-relaxed">
              Fixora AI detected life-safety hazards near public school & market roads. Review and deploy field crews immediately.
            </p>
          </div>
        </div>
      )}

      {/* 3. Six Macro Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1.5">
          <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider block">Total Received</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">{stats?.total?.count || issues.length}</p>
          <span className="text-xs font-semibold text-emerald-600 block">{stats?.total?.trend || '+12%'} vs prev month</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1.5">
          <span className="text-xs sm:text-sm font-bold text-amber-500 uppercase tracking-wider block">Pending Review</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">{stats?.pending?.count || 2}</p>
          <span className="text-xs font-semibold text-slate-400 block">{stats?.pending?.comparison || 'Awaiting dispatch'}</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1.5">
          <span className="text-xs sm:text-sm font-bold text-rose-500 uppercase tracking-wider block">Critical P0</span>
          <p className="text-2xl sm:text-3xl font-black text-rose-500 font-mono">{criticalIssues.length}</p>
          <span className="text-xs font-semibold text-rose-400 block">4-Hour SLA Target</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1.5">
          <span className="text-xs sm:text-sm font-bold text-blue-500 uppercase tracking-wider block">In Progress</span>
          <p className="text-2xl sm:text-3xl font-black text-blue-500 font-mono">{stats?.inProgress?.count || 5}</p>
          <span className="text-xs font-semibold text-blue-400 block">Crews on ground</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1.5">
          <span className="text-xs sm:text-sm font-bold text-emerald-600 uppercase tracking-wider block">Resolved Issues</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">{stats?.resolved?.count || 32}</p>
          <span className="text-xs font-semibold text-emerald-600 block">+24% photo verified</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1.5">
          <span className="text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider block">Avg Turnaround</span>
          <p className="text-2xl sm:text-3xl font-black text-primary-600 dark:text-primary-400 font-mono">{stats?.avgResolutionHours?.count || '18.4 hrs'}</p>
          <span className="text-xs font-semibold text-slate-400 block">Target: &lt; 24 hrs</span>
        </div>
      </div>

      {/* 4. Quick Action Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Link
          to="/local/complaints"
          className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] hover:border-primary-500 transition flex items-center gap-3 group shadow-soft"
        >
          <div className="p-2.5 rounded-xl bg-primary-500/10 text-primary-600 group-hover:scale-105 transition">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Complaints</h4>
            <p className="text-xs text-slate-500 truncate">Manage Register</p>
          </div>
        </Link>

        <Link
          to="/local/priority-queue"
          className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] hover:border-amber-500 transition flex items-center gap-3 group shadow-soft"
        >
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">AI Priority</h4>
            <p className="text-xs text-slate-500 truncate">Smart Triage</p>
          </div>
        </Link>

        <Link
          to="/local/workers"
          className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] hover:border-blue-500 transition flex items-center gap-3 group shadow-soft"
        >
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-105 transition">
            <HardHat className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Field Crew</h4>
            <p className="text-xs text-slate-500 truncate">Assign Workers</p>
          </div>
        </Link>

        <Link
          to="/local/projects"
          className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] hover:border-purple-500 transition flex items-center gap-3 group shadow-soft"
        >
          <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500 group-hover:scale-105 transition">
            <FolderKanban className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Dev Projects</h4>
            <p className="text-xs text-slate-500 truncate">Panchayat Works</p>
          </div>
        </Link>

        <Link
          to="/local/village"
          className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] hover:border-primary-500 transition flex items-center gap-3 group shadow-soft"
        >
          <div className="p-2.5 rounded-xl bg-primary-500/10 text-primary-600 group-hover:scale-105 transition">
            <Landmark className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Village Overview</h4>
            <p className="text-xs text-slate-500 truncate">Civic & Ward Profile</p>
          </div>
        </Link>

        <Link
          to="/local/announcements"
          className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] hover:border-emerald-500 transition flex items-center gap-3 group shadow-soft"
        >
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 group-hover:scale-105 transition">
            <Radio className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Public Notice</h4>
            <p className="text-xs text-slate-500 truncate">Broadcast Alert</p>
          </div>
        </Link>
      </div>

      {/* 5. Charts Grid: A. Complaint Trends & B. Issues by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* A. Complaint Trends (Area Chart with Daily / Weekly / Monthly toggle) */}
        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] space-y-4 shadow-soft">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Complaint Trends: Received vs Resolved
              </h3>
              <p className="text-xs text-slate-500">Tracking civic hazard volume over time</p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {['daily', 'weekly', 'monthly'].map((rng) => (
                <button
                  key={rng}
                  onClick={() => setTrendRange(rng)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg capitalize transition ${
                    trendRange === rng
                      ? 'bg-primary-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {rng}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendDataMap[trendRange]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="received" name="Received" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorReceived)" />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorResolved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* B. Issues by Category (Donut Chart) */}
        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] space-y-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Issues by Category
              </h3>
              <p className="text-xs text-slate-500">Distribution of active and reported complaints</p>
            </div>
            <span className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400">148 Total</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 h-64">
            <div className="w-48 h-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="count"
                  >
                    {categoryData.map((entry, index) => (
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

            <div className="grid grid-cols-2 gap-2 text-xs">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-md shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{cat.name}:</span>
                  <span className="font-bold font-mono text-slate-900 dark:text-white">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* 6. Charts Grid: C. Priority Distribution & D. Resolution Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* C. Priority Distribution */}
        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] space-y-4 shadow-soft">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Grievance Priority Distribution
            </h3>
            <p className="text-xs text-slate-500">Classified automatically by Fixora AI engine</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* D. Resolution Performance */}
        <Card className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] space-y-4 shadow-soft">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Zonal Resolution Performance
            </h3>
            <p className="text-xs text-slate-500">Ward 12 benchmark compliance</p>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Percentage of Complaints Resolved</span>
                <span className="text-emerald-600 font-mono">89.4% (132 of 148)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-emerald-500 w-[89.4%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">On-Time SLA Delivery (&lt; 24h)</span>
                <span className="text-blue-600 font-mono">91.6% (121 On-Time)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 w-[91.6%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Citizen Satisfaction Score</span>
                <span className="text-amber-500 font-mono">94.0% (4.7 / 5.0 Rating)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 w-[94.0%]" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 text-xs text-primary-900 dark:text-primary-200 flex items-center justify-between">
              <span>Average Resolution Turnaround:</span>
              <strong className="font-mono text-sm">18.4 Hours</strong>
            </div>
          </div>
        </Card>
      </div>

      {/* 7. Critical Issues Requiring Immediate Attention */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500" />
            <span>Critical Issues Requiring Immediate Official Action</span>
          </h2>
          <Link to="/local/priority-queue" className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
            View All in AI Queue &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {criticalIssues.map((issue) => (
            <Card key={issue.id} className="p-4 bg-white dark:bg-[#111827] border-rose-200 dark:border-rose-900/60 shadow-soft space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs">#{issue.id}</span>
                  <Badge priority="CRITICAL" size="xs" />
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                    AI Score: {issue.aiScore}/100
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{formatTimeAgo(issue.reportedAt)}</span>
              </div>

              <div className="flex gap-3">
                <img
                  src={issue.photoUrl}
                  alt={issue.title}
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                    {issue.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{issue.address}</span>
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#080D1A] p-2.5 rounded-xl border border-slate-100 dark:border-[#334155]">
                <strong>AI Note:</strong> {issue.aiRecommendation || issue.publicSafetyImpact}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <span className="text-slate-500">
                  Assigned: <strong className="text-slate-900 dark:text-white">{issue.assignedWorker?.name || 'Unassigned'}</strong>
                </span>

                <div className="flex gap-2">
                  <Link
                    to={`/local/issues/${issue.id}`}
                    className="px-3 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs transition"
                  >
                    Action Ticket
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 8. Recently Submitted Complaints Table */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Recently Submitted Complaints in Ward 12</span>
          </h2>
          <Link to="/local/issues" className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
            View Complete Register &rarr;
          </Link>
        </div>

        {/* Mobile Complaints Cards */}
        <div className="md:hidden space-y-3">
          {issues.slice(0, 5).map((issue) => (
            <div
              key={issue.id}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={issue.photoUrl}
                    alt={issue.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs">#{issue.id}</span>
                      <Badge priority={issue.priority} size="xs" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 mt-0.5">
                      {issue.title}
                    </h4>
                  </div>
                </div>

                <Link
                  to={`/local/issues/${issue.id}`}
                  className="px-2.5 py-1 rounded-lg bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-bold text-xs shrink-0"
                >
                  Details &rarr;
                </Link>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                <span className="truncate max-w-[150px]">{issue.address}</span>
                <span className="text-[11px] font-medium text-slate-400">
                  Worker: <strong className="text-slate-700 dark:text-slate-300">{issue.assignedWorker?.name?.split(' ')[0] || 'Unassigned'}</strong>
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Status:</span>
                <select
                  value={issue.status}
                  onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-slate-50 dark:bg-[#080D1A] text-xs font-bold focus:ring-1 focus:ring-primary-500"
                >
                  <option value="SUBMITTED">SUBMITTED</option>
                  <option value="UNDER_REVIEW">UNDER REVIEW</option>
                  <option value="ASSIGNED">ASSIGNED</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="RESOLVED">RESOLVE (Proof)</option>
                  <option value="REJECTED">REJECT</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Complaints Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
          <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-[#080D1A] text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-slate-200 dark:border-[#334155]">
              <tr>
                <th className="py-3.5 px-4">Ticket</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">AI Priority</th>
                <th className="py-3.5 px-4">Assigned Worker</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#334155] font-medium">
              {issues.slice(0, 5).map((issue) => (
                <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={issue.photoUrl}
                        alt={issue.title}
                        className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs sm:text-sm">#{issue.id}</span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{issue.title}</h4>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs">
                      {issue.category}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[180px] text-xs sm:text-sm truncate">
                    {issue.address}
                  </td>

                  <td className="py-3.5 px-4">
                    <Badge priority={issue.priority} size="xs" />
                  </td>

                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                    {issue.assignedWorker?.name || (
                      <span className="text-slate-400 italic">Unassigned</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4">
                    <select
                      value={issue.status}
                      onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                      className="px-2 py-1 rounded-lg border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-bold focus:ring-1 focus:ring-primary-500"
                    >
                      <option value="SUBMITTED">SUBMITTED</option>
                      <option value="UNDER_REVIEW">UNDER REVIEW</option>
                      <option value="ASSIGNED">ASSIGNED</option>
                      <option value="IN_PROGRESS">IN PROGRESS</option>
                      <option value="RESOLVED">RESOLVE (Proof)</option>
                      <option value="REJECTED">REJECT</option>
                    </select>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to={`/local/issues/${issue.id}`}
                      className="px-3 py-1.5 rounded-lg bg-primary-50 hover:bg-primary-100 dark:bg-primary-950/40 dark:hover:bg-primary-900/60 text-primary-700 dark:text-primary-300 font-bold text-xs"
                    >
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 9. Village Development Works in Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span>Panchayat Development Works in Progress</span>
          </h2>
          <Link to="/local/projects" className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
            Manage All Projects &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.slice(0, 3).map((proj) => (
            <Card key={proj.id} className="p-4 sm:p-5 space-y-3 hover:border-purple-500 transition shadow-soft">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-purple-600 dark:text-purple-400">
                  {proj.id}
                </span>
                <span className="text-xs sm:text-sm font-black font-mono text-emerald-600 dark:text-emerald-400">
                  ₹{proj.budgetLakhs} L
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                {proj.title}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-1">{proj.ward}</p>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400">Progress</span>
                  <span className="text-purple-600 dark:text-purple-400 font-mono">{proj.progressPercentage}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-purple-600 h-full rounded-full"
                    style={{ width: `${proj.progressPercentage}%` }}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Resolution Proof Upload Modal */}
      <Modal
        isOpen={proofModalOpen}
        onClose={() => setProofModalOpen(false)}
        title={`Resolution Verification Proof for #${activeTicketForProof?.id}`}
      >
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            Official government protocol: Upload photo proof of work completion and enter inspection remarks before closing complaint.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Resolution Proof Photo URL</label>
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-[#334155] max-h-48 bg-slate-900 flex items-center justify-center">
              <img src={proofPhotoUrl} alt="Proof" className="w-full h-48 object-cover" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Official Completion Remarks</label>
            <textarea
              rows={3}
              value={proofRemarks}
              onChange={(e) => setProofRemarks(e.target.value)}
              placeholder="e.g. Work inspected by Zonal JE. Pothole filled with standard bitumen cold-mix and rolled smooth."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setProofModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={CheckCircle2}
              loading={submittingProof}
              onClick={handleSubmitProof}
            >
              Verify & Complete Ticket
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

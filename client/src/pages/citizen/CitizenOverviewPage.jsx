import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { dashboardApi } from '../../api/dashboardApi';
import { issueApi } from '../../api/issueApi';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { IssuesTrendAreaChart } from '../../components/charts/IssuesTrendAreaChart';
import { CategoryDonutChart } from '../../components/charts/CategoryDonutChart';
import { IssueCard } from '../../components/issues/IssueCard';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import {
  FileText,
  Clock,
  Wrench,
  CheckCircle2,
  Plus,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Lock,
  MapPin,
  ShieldCheck
} from 'lucide-react';

export function CitizenOverviewPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.getCitizenSummary(user?.id, user?.email)
      .then((data) => {
        setSummary(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user?.id, user?.email]);

  const stats = summary?.stats || {
    totalReports: 4,
    pending: 1,
    inProgress: 2,
    resolved: 1,
    civicPoints: user?.stats?.civicPoints || 850,
    impactCitizens: 450
  };

  const handleConfirmIssue = async (id) => {
    await issueApi.confirmIssue(id);
    const refreshed = await dashboardApi.getCitizenSummary(user?.id, user?.email);
    setSummary(refreshed);
  };

  return (
    <div className="w-full space-y-6">
      {/* Privacy Notice Banner */}
      <div className="p-3.5 rounded-2xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800/60 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-2 text-primary-800 dark:text-primary-300 font-semibold">
          <Lock className="w-4 h-4 text-primary-600 shrink-0" />
          <span>Privacy Protected Citizen View: Showing ONLY your reported issues. Other citizens' reports are hidden.</span>
        </div>
        <span className="text-[11px] font-bold text-primary-700 dark:text-primary-300 bg-white dark:bg-[#111827] px-2.5 py-1 rounded-lg border border-primary-200 dark:border-primary-800">
          User: {user?.name || 'Aarav Sharma'}
        </span>
      </div>

      {/* Top Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
            alt={user?.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-primary-500 shadow-sm"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Namaste, {user?.name?.split(' ')[0] || 'Citizen'}!
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-primary-600" />
              <span>{user?.ward || 'Ward 12 - Model Town Market'}, Baddowal Grama Panchayat</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            size="md"
            variant="primary"
            icon={Plus}
            onClick={() => navigate('/citizen/report')}
            className="font-bold text-xs shadow-sm"
          >
            Report Issue
          </Button>
        </div>
      </div>

      {/* 4 Animated Stat Cards - Strictly for Current User's reports */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="My Total Reports"
          value={stats.totalReports}
          subtitle="Filed by you"
          icon={FileText}
          color="blue"
        />
        <StatCard
          title="Pending Verification"
          value={stats.pending}
          subtitle="Awaiting staff assignment"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="In Progress Work"
          value={stats.inProgress}
          subtitle="Panchayath crew on ground"
          icon={Wrench}
          color="blue"
        />
        <StatCard
          title="My Resolved Issues"
          value={stats.resolved}
          subtitle="Verified fixes"
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* Citizen Personal Impact Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-700 via-primary-600 to-indigo-700 text-white shadow-soft relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-primary-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Personal Civic Vigilance Record</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Your Reports Helped Fix {stats.resolved} Village Hazard!
          </h3>
          <p className="text-xs text-primary-100 max-w-xl leading-relaxed">
            By reporting broken pipelines and roadside garbage in your ward, you helped protect approx <strong className="text-white font-bold">{stats.impactCitizens} fellow villagers</strong>.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 z-10">
          <div className="text-center">
            <span className="text-2xl font-black font-mono">{stats.civicPoints}</span>
            <p className="text-[10px] uppercase font-bold text-primary-200">Civic Points</p>
          </div>
          <div className="w-px h-8 bg-white/30" />
          <Link
            to="/citizen/rewards"
            className="px-3 py-2 rounded-xl bg-white text-primary-800 text-xs font-bold hover:bg-primary-50 transition shadow-sm"
          >
            My Badges &rarr;
          </Link>
        </div>
      </div>

      {/* My Reports Stream & Tracking */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              My Submitted Reports ({stats.totalReports})
            </h3>
            <p className="text-xs text-slate-500">Only your personal complaints are listed here</p>
          </div>
          <Link
            to="/citizen/reports"
            className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
          >
            <span>Manage All Reports</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {(summary?.recentIssues || []).map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              onClick={(iss) => setSelectedIssue(iss)}
              onConfirm={handleConfirmIssue}
            />
          ))}
        </div>
      </div>

      {/* Floating Action Button (FAB) for Quick Report */}
      <button
        onClick={() => navigate('/citizen/report')}
        className="fixed bottom-6 right-6 z-30 p-3.5 sm:p-4 rounded-full bg-primary-600 hover:bg-primary-700 text-white shadow-glow flex items-center gap-2 group transition-all duration-300 hover:scale-105 active:scale-95"
        title="File a civic complaint"
      >
        <Plus className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
        <span className="font-bold text-xs pr-1 hidden xs:inline sm:inline">Report Issue</span>
      </button>

      {/* Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
        onConfirm={handleConfirmIssue}
      />
    </div>
  );
}

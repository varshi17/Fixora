import React, { useState, useEffect } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { IssuesTrendAreaChart } from '../../components/charts/IssuesTrendAreaChart';
import { CategoryDonutChart } from '../../components/charts/CategoryDonutChart';
import { DepartmentBarChart } from '../../components/charts/DepartmentBarChart';
import { WardHeatmapTable } from '../../components/charts/WardHeatmapTable';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { issueApi } from '../../api/issueApi';
import { dashboardApi } from '../../api/dashboardApi';
import {
  ShieldCheck,
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  TrendingUp,
  MapPin,
  LockOpen
} from 'lucide-react';

export function PublicTransparencyPage() {
  const [issues, setIssues] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [selectedIssue, setSelectedIssue] = useState(null);

  useEffect(() => {
    issueApi.getAllIssues().then((res) => setIssues(res));
    dashboardApi.getAdminAnalytics().then((res) => setAnalytics(res));
  }, []);

  const summary = analytics?.citySummary || {};

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      <Navbar />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-20 sm:pt-24 pb-8 space-y-8">
        {/* Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-primary-800 to-slate-900 text-white shadow-soft relative overflow-hidden space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-primary-200">
            <LockOpen className="w-3.5 h-3.5" />
            <span>Open Civic Data Initiative • No Login Required</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            City Civic Grievance & Resolution Transparency Portal
          </h1>
          <p className="text-xs sm:text-sm text-primary-100 max-w-2xl leading-relaxed">
            Fixora guarantees radical municipal accountability. Every reported pothole, streetlight failure, and sanitation hazard is publicly auditable with verified photographic evidence.
          </p>
        </div>

        {/* Public Stats Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Public Complaints Logged"
            value="4,892"
            subtitle="Verified geo-reports"
            icon={Building2}
            color="teal"
          />
          <StatCard
            title="Civic Resolutions Done"
            value="4,120"
            subtitle="84.2% completion rate"
            icon={CheckCircle2}
            color="emerald"
          />
          <StatCard
            title="Average City Resolution"
            value="28.4 hrs"
            subtitle="From submission to fix"
            icon={Clock}
            color="amber"
          />
          <StatCard
            title="Active Municipal Wards"
            value="32 Wards"
            subtitle="Complete city coverage"
            icon={MapPin}
            color="blue"
          />
        </div>


        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Department Performance & Case Load
              </h3>
              <p className="text-xs text-slate-500">Assigned vs Resolved by municipal agency</p>
            </div>
            <DepartmentBarChart data={analytics?.departmentPerformance || []} />
          </Card>

          <Card className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Monthly Municipal Resolution Velocity
              </h3>
              <p className="text-xs text-slate-500">Reported issues vs completed work orders</p>
            </div>
            <IssuesTrendAreaChart data={analytics?.reportsTrend || []} />
          </Card>
        </div>

        {/* Category Breakdown & Ward Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Issues by Civic Category
              </h3>
              <p className="text-xs text-slate-500">Relative distribution across city</p>
            </div>
            <CategoryDonutChart data={analytics?.categoryDistribution || []} />
          </Card>

          <Card className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Ward-Wise Vulnerability & Grievance Load
              </h3>
              <p className="text-xs text-slate-500">Public scoreboard of municipal ward efficiency</p>
            </div>
            <WardHeatmapTable data={analytics?.wardHotspots || []} />
          </Card>
        </div>
      </main>

      <Footer />

      {/* Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
      />
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { dashboardApi } from '../../api/dashboardApi';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { StatCard } from '../../components/ui/StatCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DepartmentBarChart } from '../../components/charts/DepartmentBarChart';
import { IssuesTrendAreaChart } from '../../components/charts/IssuesTrendAreaChart';
import { CategoryDonutChart } from '../../components/charts/CategoryDonutChart';
import { WardHeatmapTable } from '../../components/charts/WardHeatmapTable';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Flame,
  FileSpreadsheet,
  Download,
  Printer,
  Calendar,
  Filter,
  Users,
  Building2,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30d');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [mandalFilter, setMandalFilter] = useState('ALL');

  useEffect(() => {
    dashboardApi.getAdminAnalytics().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const summary = data?.citySummary || {};

  const handleExportCSV = () => {
    const headers = ['Metric', 'Value'];
    const rows = [
      ['Total District Complaints', summary.totalIssuesReported || 4892],
      ['Total Resolved', summary.totalResolved || 4120],
      ['Resolution Rate', summary.resolutionRate || '89.4%'],
      ['Average Turnaround Time (Hours)', summary.avgResolutionHours || '18.4'],
      ['SLA Compliance Rate', summary.slaComplianceRate || '93.8%'],
      ['Export Date', new Date().toISOString()]
    ];
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `City_Analytics_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Citywide Analytics CSV Report downloaded.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <BarChart3 className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Citywide Advanced Analytics & SLA Audit</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Central Directorate Performance telemetry • 24 Wards, 7 Panchayats & 6 Municipal Departments.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            icon={Printer}
            onClick={handlePrint}
            className="w-full sm:w-auto justify-center text-xs sm:text-sm font-bold"
          >
            Print Dossier
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={Download}
            onClick={handleExportCSV}
            className="w-full sm:w-auto justify-center text-xs sm:text-sm font-bold"
          >
            Export CSV Audit Report
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Audit Timeframe</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl font-semibold text-slate-900 dark:text-white"
            >
              <option value="7d">Last 7 Days (Weekly Review)</option>
              <option value="30d">Last 30 Days (Monthly Directorate)</option>
              <option value="90d">Last Quarter (Quarterly Audit)</option>
              <option value="ytd">Year to Date (Fiscal 2026)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Mandal / Sub-Division</label>
            <select
              value={mandalFilter}
              onChange={(e) => setMandalFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl font-semibold text-slate-900 dark:text-white"
            >
              <option value="ALL">All Mandals (Citywide)</option>
              <option value="West">Ludhiana West</option>
              <option value="South">Ludhiana South</option>
              <option value="East">Ludhiana East</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Municipal Department</label>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl font-semibold text-slate-900 dark:text-white"
            >
              <option value="ALL">All Departments</option>
              <option value="PWD">Public Works Department (PWD)</option>
              <option value="SWM">Sanitation (SWM)</option>
              <option value="ELEC">Punjab State Power Corp (PSPCL)</option>
              <option value="DRAIN">Municipal Drainage Board</option>
              <option value="WSSB">Water Supply Board</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Top 4 Macro Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total District Complaints"
          value={summary.totalIssuesReported?.toLocaleString() || '4,892'}
          subtitle="All 24 Wards logged"
          icon={BarChart3}
          color="primary"
        />
        <StatCard
          title="Verified Resolved"
          value={summary.totalResolved?.toLocaleString() || '4,120'}
          subtitle={`${summary.resolutionRate || '89.4%'} completion rate`}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Avg Municipal SLA"
          value={`${summary.avgResolutionHours || '18.4'} hrs`}
          subtitle="Target < 24.0 hours"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="SLA Compliance"
          value={summary.slaComplianceRate || '93.8%'}
          subtitle="On-time delivery"
          icon={TrendingUp}
          color="blue"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Volume Bar Chart */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Department Work Order Volume
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Assigned vs Resolved complaints across municipal bodies
              </p>
            </div>
            <Badge variant="primary" size="xs">Live Telemetry</Badge>
          </div>
          <DepartmentBarChart data={data?.panchayatPerformance || []} />
        </Card>

        {/* 6-Month Resolution Velocity */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Monthly District Resolution Velocity
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">Report intake vs successfully verified fixes</p>
            </div>
            <Badge variant="accent" size="xs">Seasonal Trend</Badge>
          </div>
          <IssuesTrendAreaChart data={data?.reportsTrend || []} />
        </Card>
      </div>

      {/* Category Breakdown & Ward Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Grievance Category Spread
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">Breakdown across water, roads, drainage & waste</p>
          </div>
          <CategoryDonutChart data={data?.categoryDistribution || []} />
        </Card>

        {/* Ward Hotspots Table */}
        <Card className="lg:col-span-2 p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <span>Ward Vulnerability & Priority Ranking</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Prioritise municipal repair tenders to high-complaint zones
              </p>
            </div>
          </div>
          <WardHeatmapTable data={data?.wardHotspots || []} />
        </Card>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Sparkles,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock,
  RotateCcw,
  Sliders,
  Send,
  Eye,
  Info
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import toast from 'react-hot-toast';

export function AdminAIMonitoringPage() {
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Manual Override Modal
  const [overrideModalOpen, setOverrideModalOpen] = useState(false);
  const [selectedQueueItem, setSelectedQueueItem] = useState(null);
  const [targetDept, setTargetDept] = useState('PWD');
  const [targetDeptName, setTargetDeptName] = useState('Public Works Department (PWD)');
  const [targetCategory, setTargetCategory] = useState('Roads and Potholes');

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAiMonitoringData();
      setAiData(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenOverride = (item) => {
    setSelectedQueueItem(item);
    setTargetDept('ELEC');
    setTargetDeptName('Punjab State Power Corp (Electricity Board)');
    setTargetCategory('Streetlights & Electrical Hazards');
    setOverrideModalOpen(true);
  };

  const handleConfirmOverride = async (e) => {
    e.preventDefault();
    try {
      await adminApi.overrideAiClassification(
        selectedQueueItem.id,
        targetDept,
        targetDeptName,
        targetCategory
      );
      toast.success(`Issue #${selectedQueueItem.issueId} manually re-routed to ${targetDeptName}!`);
      setOverrideModalOpen(false);
      loadData();
    } catch {
      toast.error('Failed to override classification.');
    }
  };

  if (loading || !aiData) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs sm:text-sm text-slate-500 font-bold">Connecting to Fixora AI Telemetry & Triage Engine...</p>
      </div>
    );
  }

  const { summary, confidenceDistribution, categoryBreakdown, duplicateClusters, misclassificationQueue } = aiData;

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/50 border border-amber-900/40 text-white shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulated AI Engine</span>
              </span>
              <span className="text-xs font-bold text-amber-300 font-mono">
                {summary.modelName}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              AI Triage, Classification & De-duplication Telemetry
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Real-time monitoring of automated grievance categorization, computer vision hazard scoring, duplicate clustering, and cross-department routing.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs space-y-1">
            <span className="text-amber-300 font-bold uppercase tracking-wider block">Est. Labor Saved:</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-white">
              ~{summary.estimatedManHoursSaved} Hours
            </span>
            <span className="text-slate-300 block text-[11px]">Auto-grouped duplicates & triage</span>
          </div>
        </div>

        {/* SIH Simulation Disclaimer */}
        <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Demonstration Notice:</strong> AI accuracy metrics and computer vision confidence scores represent simulated telemetry for validation and demonstration purposes.
          </span>
        </div>
      </div>

      {/* 2. Six Primary AI Telemetry KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider block">Analysed Issues</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">{summary.totalAnalyzed}</p>
          <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 block">100% processed</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-emerald-600 uppercase tracking-wider block">Category Accuracy</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">{summary.categoryAccuracy}</p>
          <span className="text-xs font-semibold text-slate-400 block">CV + Text classification</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-blue-500 uppercase tracking-wider block">Duplicates Merged</span>
          <p className="text-2xl sm:text-3xl font-black text-blue-500 font-mono">{summary.duplicatesDetected}</p>
          <span className="text-xs font-semibold text-blue-400 block">50m radius GPS cluster</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-rose-500 uppercase tracking-wider block">P0 Critical Hazards</span>
          <p className="text-2xl sm:text-3xl font-black text-rose-500 font-mono">{summary.criticalPredicted}</p>
          <span className="text-xs font-semibold text-rose-400 block">Instant SMS Escalation</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-amber-500 uppercase tracking-wider block">Auto-Routing Match</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">{summary.autoRoutingAccuracy}</p>
          <span className="text-xs font-semibold text-slate-400 block">Direct to Zonal Officers</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-purple-600 uppercase tracking-wider block">Avg Analysis Time</span>
          <p className="text-2xl sm:text-3xl font-black text-purple-600 font-mono">{summary.avgProcessingSeconds}</p>
          <span className="text-xs font-semibold text-slate-400 block">Cloud Vision latency</span>
        </div>
      </div>

      {/* 3. Charts: Confidence Score Distribution & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Confidence Distribution */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span>AI Confidence Level Distribution</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">Distribution of classification certainty across submitted citizen tickets</p>
          </div>

          <div className="space-y-3 pt-2">
            {confidenceDistribution.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{item.range}</span>
                  <span className="font-mono text-slate-900 dark:text-white">
                    {item.count} ({item.percent}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] text-xs text-slate-600 dark:text-slate-400">
            Tickets scoring <strong>&lt; 70%</strong> are automatically redirected to the Human Review Queue below for Super Admin routing verification.
          </div>
        </Card>

        {/* Category Classification Breakdown */}
        <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span>Category Auto-Routing Breakdown</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">Classification volume and precision rating per municipal department</p>
          </div>

          {/* Mobile Breakdown Cards */}
          <div className="sm:hidden space-y-2">
            {categoryBreakdown.map((c, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{c.category}</p>
                  <span className="text-[11px] text-slate-400">Vol: {c.count}</span>
                </div>
                <div className="text-right space-y-1">
                  <span className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-bold text-[10px] border border-primary-200 dark:border-primary-800 block">
                    {c.dept}
                  </span>
                  <span className="text-emerald-600 font-bold font-mono text-[11px] block">{c.accuracy}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-[#080D1A] text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-slate-200 dark:border-[#334155]">
                <tr>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Volume</th>
                  <th className="py-2.5 px-3">Accuracy</th>
                  <th className="py-2.5 px-3">Target Dept</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#334155] font-medium">
                {categoryBreakdown.map((c, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{c.category}</td>
                    <td className="py-2.5 px-3 font-mono">{c.count}</td>
                    <td className="py-2.5 px-3 text-emerald-600 font-bold font-mono">{c.accuracy}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-bold text-xs border border-primary-200 dark:border-primary-800">
                        {c.dept}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* 4. Active Duplicate Detection Clusters */}
      <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Copy className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span>AI Duplicate Detection & Auto-Grouping Clusters</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Multiple citizens reporting the same physical hazard within a 50-meter radius are combined into a single work order.
            </p>
          </div>
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 px-3 py-1 rounded-xl border border-primary-200 dark:border-primary-800 font-mono w-max">
            {duplicateClusters.length} Active Spatial Clusters
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {duplicateClusters.map((cluster) => (
            <div
              key={cluster.clusterId}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-primary-600 dark:text-primary-400">
                  {cluster.clusterId}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold font-mono">
                  {cluster.similarityScore} Match
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Primary Ticket: #{cluster.primaryTicket}
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 mt-0.5">
                  {cluster.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{cluster.location}</p>
              </div>

              <div className="p-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] text-xs space-y-1">
                <span className="text-slate-400 block font-semibold">
                  Merged {cluster.duplicatesCount} Reports from Citizens:
                </span>
                <p className="text-slate-700 dark:text-slate-300 line-clamp-1 font-bold">
                  {cluster.citizensMerged.join(', ')}
                </p>
              </div>

              <span className="text-xs text-primary-600 dark:text-primary-400 font-bold block pt-1">
                ✓ {cluster.actionTaken}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* 5. Misclassification Review Queue & Manual Department Override */}
      <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-amber-500" />
              <span>Ambiguous Triage & Manual Department Override Queue</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Low-confidence or cross-functional grievances flagged for administrative department re-assignment.
            </p>
          </div>
          <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950 px-3 py-1 rounded-xl border border-amber-200 dark:border-amber-800 font-mono w-max">
            {misclassificationQueue.length} Pending Review
          </span>
        </div>

        {misclassificationQueue.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-xs sm:text-sm">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
            <p className="font-bold">Queue Clear!</p>
            <p>All submitted citizen complaints have been successfully categorized and assigned.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {misclassificationQueue.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={item.photoUrl}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-primary-600 dark:text-primary-400">
                        #{item.issueId}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        AI Confidence: {item.confidence}%
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">{item.location}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
                      Reason Flagged: {item.flaggedReason}
                    </p>
                    <p className="text-xs text-slate-500">
                      Suggested Department: <strong>{item.aiSuggestedDept}</strong>
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex sm:flex-col items-stretch sm:items-end gap-2 w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="sm"
                    icon={Sliders}
                    onClick={() => handleOpenOverride(item)}
                    className="w-full sm:w-auto justify-center text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950"
                  >
                    Manual Override
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* 6. Manual Override Modal */}
      <Modal
        isOpen={overrideModalOpen}
        onClose={() => setOverrideModalOpen(false)}
        title={`Re-route Complaint #${selectedQueueItem?.issueId}`}
      >
        <form onSubmit={handleConfirmOverride} className="space-y-4 text-xs sm:text-sm">
          <p className="text-slate-600 dark:text-slate-300">
            Super Admin Override: Assign this grievance to the primary responsible civic authority.
          </p>

          <div className="p-3 rounded-xl bg-slate-100 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">{selectedQueueItem?.title}</span>
            <p className="text-xs text-slate-500">{selectedQueueItem?.location}</p>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Assigned Department</label>
            <select
              value={targetDept}
              onChange={(e) => {
                setTargetDept(e.target.value);
                const names = {
                  PWD: 'Public Works Department (PWD)',
                  SWM: 'Sanitation & Solid Waste Management',
                  ELEC: 'Punjab State Power Corp (Electricity Board)',
                  DRAIN: 'Municipal Drainage & Sewerage Board',
                  WSSB: 'Water Supply & Sanitation Board'
                };
                setTargetDeptName(names[e.target.value] || e.target.value);
              }}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-semibold"
            >
              <option value="PWD">Public Works Department (PWD)</option>
              <option value="SWM">Sanitation & Solid Waste Management (SWM)</option>
              <option value="ELEC">Punjab State Power Corp (Electricity Board)</option>
              <option value="DRAIN">Municipal Drainage & Sewerage Board</option>
              <option value="WSSB">Water Supply & Sanitation Board</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Target Category</label>
            <select
              value={targetCategory}
              onChange={(e) => setTargetCategory(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-semibold"
            >
              <option value="Roads and Potholes">Roads and Potholes</option>
              <option value="Garbage & Sanitation">Garbage & Sanitation</option>
              <option value="Streetlights & Electrical Hazards">Streetlights & Electrical Hazards</option>
              <option value="Drainage & Sewage">Drainage & Sewage</option>
              <option value="Drinking Water Supply">Drinking Water Supply</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setOverrideModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" icon={CheckCircle2}>
              Confirm Re-routing
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

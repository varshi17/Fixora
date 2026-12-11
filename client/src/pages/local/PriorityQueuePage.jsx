import React, { useState, useEffect } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  AlertTriangle,
  BrainCircuit,
  Users,
  ThumbsUp,
  Building2,
  CheckCircle2,
  ShieldAlert,
  Flame,
  ArrowRight,
  SlidersHorizontal,
  Info,
  Clock,
  Eye,
  Check,
  ChevronDown,
  Layers,
  MapPin
} from 'lucide-react';
import toast from 'react-hot-toast';

export function PriorityQueuePage() {
  const { user } = useAuth();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [selectedIssueForAiModal, setSelectedIssueForAiModal] = useState(null);
  const [overrideModalOpen, setOverrideModalOpen] = useState(false);
  const [issueToOverride, setIssueToOverride] = useState(null);
  const [newPriority, setNewPriority] = useState('HIGH');
  const [overrideReason, setOverrideReason] = useState('');

  const loadQueue = async () => {
    setLoading(true);
    try {
      const data = await departmentApi.getPriorityQueue();
      setQueue(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const handleAcceptRecommendation = async (issue) => {
    try {
      await departmentApi.updateStatus(issue.id, {
        status: 'UNDER_REVIEW',
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: `AI recommendation accepted. Priority confirmed at score ${issue.aiScore}/100.`
      });
      toast.success(`Accepted AI recommendation for complaint #${issue.id}!`);
      loadQueue();
    } catch {
      toast.error('Failed to accept recommendation.');
    }
  };

  const handleOpenOverride = (issue) => {
    setIssueToOverride(issue);
    setNewPriority(issue.priority);
    setOverrideReason('Field inspection confirms hazard severity requires adjusted priority tier.');
    setOverrideModalOpen(true);
  };

  const handleConfirmOverride = async () => {
    try {
      const pScoreMap = { CRITICAL: 95, HIGH: 82, MEDIUM: 60, LOW: 40 };
      await departmentApi.updatePriority(issueToOverride.id, {
        priority: newPriority,
        aiScore: pScoreMap[newPriority] || 70,
        reason: overrideReason,
        officerName: user?.name || 'Er. Rajesh Verma'
      });
      toast.success(`Priority for #${issueToOverride.id} manually overridden to ${newPriority}`);
      setOverrideModalOpen(false);
      setIssueToOverride(null);
      loadQueue();
    } catch {
      toast.error('Failed to override priority.');
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-rose-500 bg-rose-500/10 border-rose-500/30';
    if (score >= 75) return 'text-orange-500 bg-orange-500/10 border-orange-500/30';
    if (score >= 55) return 'text-amber-500 bg-amber-500/10 border-amber-500/30';
    return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
  };

  return (
    <div className="space-y-6">
      {/* 1. Header with Simulated Prediction Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-500 text-slate-950 font-black">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <span>AI-Assisted Smart Priority Queue</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-primary-100 text-primary-800 dark:bg-primary-950/40 dark:text-primary-300">
                  Automated Triage
                </span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Complaints dynamically ranked by Computer Vision & Civic Risk multi-factor scoring.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold font-mono">
            {queue.length} Active in Priority Stream
          </span>
        </div>
      </div>

      {/* Mandatory Simulated AI Disclaimer Notice Banner */}
      <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold uppercase tracking-wider block">
            Government Compliance Notice: Simulated Demo Predictions
          </span>
          <p className="leading-relaxed opacity-90">
            All risk assessments, severity scores, and citizen footfall numbers displayed in this queue are simulated demonstration outputs generated by Fixora's computer vision and geospatial density model algorithms. Government officials possess final authority to override any score.
          </p>
        </div>
      </div>

      {/* 2. Priority Ranking Criteria Ribbon */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft">
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
          AI Multi-Factor Ranking Algorithm
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#080D1A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Hazard Severity</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#080D1A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span>Public Safety Impact</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#080D1A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>Affected Citizens</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#080D1A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Complaint Age (SLA)</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#080D1A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            <span>Citizen Confirmations</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#080D1A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span>Duplicate Detection</span>
          </div>
        </div>
      </div>

      {/* 3. The Ranked Priority Queue Stream */}
      <div className="space-y-4">
        {queue.map((issue, index) => {
          const scoreClass = getScoreColor(issue.aiScore || 50);

          return (
            <Card
              key={issue.id}
              className={`p-5 sm:p-6 bg-white dark:bg-[#111827] border transition-all duration-200 shadow-soft ${
                issue.priority === 'CRITICAL'
                  ? 'border-rose-400 dark:border-rose-900/80 shadow-rose-500/5'
                  : 'border-slate-200 dark:border-[#334155]'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                {/* Left: Rank Badge + Photo + Title */}
                <div className="flex items-start gap-4 flex-1">
                  {/* Queue Position Pill */}
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Rank</span>
                    <span className="text-2xl sm:text-3xl font-black font-mono text-slate-900 dark:text-white">
                      #{index + 1}
                    </span>
                  </div>

                  {/* Complaint Thumbnail */}
                  <img
                    src={issue.photoUrl}
                    alt={issue.title}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-slate-200 dark:border-[#334155] shrink-0 shadow-xs"
                  />

                  {/* Metadata */}
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-xs sm:text-sm text-primary-600 dark:text-primary-400">
                        #{issue.id}
                      </span>
                      <Badge priority={issue.priority} size="xs" />
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {issue.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formatTimeAgo(issue.reportedAt)}</span>
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {issue.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{issue.address}</span>
                    </p>

                    {/* AI Reasoning Strip */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-100 dark:border-[#334155] text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1">
                      <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 text-xs sm:text-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>AI Triage Analysis:</span>
                      </span>
                      <p className="leading-relaxed">
                        {issue.aiRecommendation || issue.publicSafetyImpact}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: AI Score Gauge & Impact Metrics */}
                <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4 border-t lg:border-t-0 border-slate-100 dark:border-[#334155] pt-3 lg:pt-0 shrink-0">
                  {/* Priority Score Circle */}
                  <div className={`p-3 rounded-2xl border text-center ${scoreClass}`}>
                    <span className="text-[10px] font-black uppercase tracking-wider block">AI Priority Score</span>
                    <span className="text-2xl sm:text-3xl font-black font-mono block leading-none mt-1">
                      {issue.aiScore || 85}
                    </span>
                    <span className="text-[10px] font-bold block mt-1">
                      Confidence: {issue.confidence || 95}%
                    </span>
                  </div>

                  {/* Impact Stats */}
                  <div className="text-xs space-y-1 text-right">
                    <div className="flex items-center justify-end gap-1.5 text-slate-600 dark:text-slate-400 font-medium">
                      <Users className="w-3.5 h-3.5 text-blue-500" />
                      <span>~{issue.affectedCitizensEstimated?.toLocaleString() || 1200} Citizens Impacted</span>
                    </div>
                    <div className="flex items-center justify-end gap-1.5 text-slate-600 dark:text-slate-400 font-medium">
                      <ThumbsUp className="w-3.5 h-3.5 text-primary-500" />
                      <span>{issue.confirmationsCount || 1} Community Upvotes</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Dept: <strong className="text-slate-700 dark:text-slate-200">{issue.deptCode || 'PWD'}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Toolbar on each card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-[#334155] mt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Status: <strong className="text-slate-900 dark:text-white">{issue.status}</strong>
                  </span>
                  {issue.assignedWorker && (
                    <span className="text-xs text-primary-600 dark:text-primary-400 font-bold">
                      • Assigned to {issue.assignedWorker.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                  {/* View Detailed AI Breakdown */}
                  <button
                    onClick={() => setSelectedIssueForAiModal(issue)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-[#334155] text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-[#080D1A] transition flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View AI Breakdown</span>
                  </button>

                  {/* Override Priority */}
                  <button
                    onClick={() => handleOpenOverride(issue)}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center gap-1.5"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Override Priority</span>
                  </button>

                  {/* Accept AI Recommendation */}
                  <button
                    onClick={() => handleAcceptRecommendation(issue)}
                    className="px-3.5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs transition shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Accept AI Recommendation</span>
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* 4. Detailed AI Breakdown Modal */}
      <Modal
        isOpen={!!selectedIssueForAiModal}
        onClose={() => setSelectedIssueForAiModal(null)}
        title={`AI Risk Triage Analysis: Ticket #${selectedIssueForAiModal?.id}`}
      >
        {selectedIssueForAiModal && (
          <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
              <span className="font-bold uppercase tracking-wider block">Fixora Computer Vision & Telemetry</span>
              <p className="mt-0.5">
                Classified from uploaded citizen image with EXIF timestamp and GPS coordinates.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 font-semibold">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Predicted Category</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block">
                  {selectedIssueForAiModal.category}
                </span>
                <span className="text-[11px] text-primary-600 dark:text-primary-400">
                  Confidence: {selectedIssueForAiModal.confidence || 96}%
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Calculated Score</span>
                <span className="text-sm font-bold font-mono text-rose-500 mt-1 block">
                  {selectedIssueForAiModal.aiScore} / 100
                </span>
                <span className="text-[11px] text-slate-400">
                  Tier: {selectedIssueForAiModal.priority}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated Public Impact</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block">
                  {selectedIssueForAiModal.affectedCitizensEstimated?.toLocaleString()} Residents
                </span>
                <span className="text-[11px] text-slate-400">
                  Based on ward density & footfall
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Duplicate Analysis</span>
                <span className="text-sm font-bold text-emerald-600 mt-1 block">
                  {selectedIssueForAiModal.duplicateReportsCount || 0} Nearby Duplicates
                </span>
                <span className="text-[11px] text-slate-400">
                  Clustered within 50m geofence
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-slate-900 dark:text-white">Public Safety Assessment</span>
              <p className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] leading-relaxed">
                {selectedIssueForAiModal.publicSafetyImpact || 'Evaluated for road traffic disturbance, pedestrian trip hazard, and environmental pathogen risk.'}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
              <Button variant="primary" size="sm" onClick={() => setSelectedIssueForAiModal(null)}>
                Close Analysis
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* 5. Override Priority Modal */}
      <Modal
        isOpen={overrideModalOpen}
        onClose={() => setOverrideModalOpen(false)}
        title={`Override AI Priority for #${issueToOverride?.id}`}
      >
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            As an authorised local officer, you can override the automated priority rank if local field factors require immediate intervention or deprioritisation.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">New Priority Level</label>
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] font-bold text-xs"
            >
              <option value="CRITICAL">Critical (P0 - Immediate 4hr SLA)</option>
              <option value="HIGH">High (P1 - 24hr SLA)</option>
              <option value="MEDIUM">Medium (P2 - 48hr SLA)</option>
              <option value="LOW">Low (P3 - Scheduled Maintenance)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Official Justification / Reason</label>
            <textarea
              rows={3}
              value={overrideReason}
              onChange={(e) => setOverrideReason(e.target.value)}
              placeholder="State reason for manual adjustment..."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setOverrideModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" icon={Check} onClick={handleConfirmOverride}>
              Confirm Priority Override
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

import React, { useState } from 'react';
import { Drawer } from '../ui/Drawer';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Timeline } from '../ui/Timeline';
import { formatDate, formatTimeAgo, formatCoordinates } from '../../utils/formatters';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import {
  MapPin,
  Building2,
  Calendar,
  ThumbsUp,
  BrainCircuit,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';
import toast from 'react-hot-toast';

export function IssueDetailDrawer({ issue, isOpen, onClose, onConfirm, onStatusUpdate }) {
  const [reopenModal, setReopenModal] = useState(false);
  const [reopenReason, setReopenReason] = useState('');

  if (!issue) return null;

  const cat = ISSUE_CATEGORIES.find((c) => c.id === issue.category) || {
    label: issue.category
  };

  const handleConfirmResolved = () => {
    toast.success('Thank you for verifying! Resolution confirmed by community.');
    if (onStatusUpdate) {
      onStatusUpdate(issue.id, {
        status: 'RESOLVED',
        remarks: 'Resolution verified by reporting citizen.'
      });
    }
  };

  const handleReopenSubmit = () => {
    if (!reopenReason.trim()) {
      toast.error('Please specify the reason why the problem persists.');
      return;
    }
    toast.success('Issue reopened and escalated back to municipal department.');
    if (onStatusUpdate) {
      onStatusUpdate(issue.id, {
        status: 'IN_PROGRESS',
        remarks: `Reopened by citizen: ${reopenReason}`
      });
    }
    setReopenModal(false);
    setReopenReason('');
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={`Issue #${issue.id}`}>
      <div className="space-y-6">
        {/* Photo with status overlays */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 shadow-sm">
          <img
            src={issue.photoUrl}
            alt={issue.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge status={issue.status} size="sm" />
            <Badge priority={issue.priority} size="sm" />
          </div>
        </div>

        {/* Title & Metadata */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            <span>{cat.label}</span>
            <span>•</span>
            <span className="text-slate-500 font-mono">#{issue.id}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1 leading-snug">
            {issue.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
              <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{issue.ward || 'Municipal Ward'}</p>
                <p className="text-slate-500 text-[11px] mt-0.5">{issue.address}</p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                  {formatCoordinates(issue.lat, issue.lng)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
              <Building2 className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Assigned Department</p>
                <p className="text-slate-500 text-[11px] mt-0.5">{issue.department}</p>
                <span className="inline-block px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded font-mono text-[10px] mt-0.5 font-bold">
                  {issue.deptCode}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Upvote & Reporter Bar */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <img
              src={issue.reportedBy?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
              alt={issue.reportedBy?.name}
              className="w-8 h-8 rounded-full object-cover border border-slate-300 dark:border-slate-700"
            />
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                {issue.reportedBy?.name || 'Citizen'}
              </p>
              <p className="text-[11px] text-slate-500">Reported {formatTimeAgo(issue.reportedAt)}</p>
            </div>
          </div>

          <Button
            size="sm"
            variant={issue.userConfirmed ? 'primary' : 'outline'}
            icon={ThumbsUp}
            onClick={() => onConfirm && onConfirm(issue.id)}
            className="text-xs"
          >
            {issue.userConfirmed ? 'Upvoted' : 'Confirm'} ({issue.confirmationsCount || 0})
          </Button>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Citizen Description
          </h4>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800">
            {issue.description || 'No additional description provided.'}
          </p>
        </div>

        {/* Fixora AI Triage Box */}
        {issue.aiAnalysis && (
          <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-800/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-primary-800 dark:text-primary-300 font-bold text-sm">
                <BrainCircuit className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span>Fixora AI Triage & Assessment</span>
              </div>
              <span className="px-2 py-0.5 text-xs font-bold bg-primary-200/70 dark:bg-primary-900 text-primary-900 dark:text-primary-200 rounded-full">
                Confidence {(issue.aiAnalysis.confidence * 100).toFixed(0)}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-white dark:bg-[#111827] rounded-xl border border-[#E2E8F0] dark:border-[#334155]">
                <span className="text-slate-500 text-[10px] uppercase font-semibold">Priority Tier</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{issue.aiAnalysis.priorityTier}</p>
              </div>
              <div className="p-2.5 bg-white dark:bg-[#111827] rounded-xl border border-[#E2E8F0] dark:border-[#334155]">
                <span className="text-slate-500 text-[10px] uppercase font-semibold">Severity</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{issue.aiAnalysis.severity}</p>
              </div>
            </div>

            {issue.aiAnalysis.riskAssessment && (
              <p className="text-xs text-primary-900 dark:text-primary-200/90 leading-relaxed">
                <span className="font-semibold">Safety Assessment: </span>
                {issue.aiAnalysis.riskAssessment}
              </p>
            )}
          </div>
        )}

        {/* Resolution Proof Card (if resolved) */}
        {issue.resolutionProof && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Official Resolution Proof</span>
            </div>

            <div className="rounded-xl overflow-hidden border border-emerald-200 dark:border-emerald-900">
              <img
                src={issue.resolutionProof.photoUrl}
                alt="Resolution proof"
                className="w-full h-48 object-cover"
              />
            </div>

            <div className="text-xs space-y-1 text-emerald-900 dark:text-emerald-200">
              <p className="font-medium">{issue.resolutionProof.remarks}</p>
              <div className="flex items-center justify-between text-[11px] text-emerald-700 dark:text-emerald-300 pt-1">
                <span>Verified by: {issue.resolutionProof.officerName}</span>
                <span>{formatDate(issue.resolutionProof.completedAt)}</span>
              </div>
            </div>

            {/* Citizen verification actions */}
            <div className="pt-2 flex items-center gap-2 border-t border-emerald-200 dark:border-emerald-900">
              <Button
                variant="primary"
                size="sm"
                icon={CheckCircle2}
                onClick={handleConfirmResolved}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-xs"
              >
                Confirm Fixed
              </Button>
              <Button
                variant="outline"
                size="sm"
                icon={RotateCcw}
                onClick={() => setReopenModal(true)}
                className="text-xs border-emerald-300 text-emerald-800 dark:text-emerald-300"
              >
                Reopen Ticket
              </Button>
            </div>
          </div>
        )}

        {/* Reopen Modal prompt */}
        {reopenModal && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-xs">
              <AlertTriangle className="w-4 h-4" />
              <span>State why this civic issue is still not fixed:</span>
            </div>
            <textarea
              rows={2}
              value={reopenReason}
              onChange={(e) => setReopenReason(e.target.value)}
              placeholder="e.g. The pothole was only partially filled and broke open again after rain..."
              className="w-full p-2.5 text-xs rounded-lg border border-rose-300 dark:border-rose-700 dark:bg-slate-900 dark:text-white"
            />
            <div className="flex justify-end gap-2 pt-1">
              <Button size="sm" variant="ghost" onClick={() => setReopenModal(false)} className="text-xs">
                Cancel
              </Button>
              <Button size="sm" variant="danger" onClick={handleReopenSubmit} className="text-xs">
                Submit Reopen Request
              </Button>
            </div>
          </div>
        )}

        {/* Vertical Status Timeline */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Resolution Progress Timeline
          </h4>
          <Timeline items={issue.timeline || []} />
        </div>
      </div>
    </Drawer>
  );
}

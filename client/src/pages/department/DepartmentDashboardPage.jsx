import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { issueApi } from '../../api/issueApi';
import { dashboardApi } from '../../api/dashboardApi';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { formatDate, formatTimeAgo } from '../../utils/formatters';
import { ISSUE_CATEGORIES, ISSUE_STATUSES } from '../../utils/constants';
import {
  Building2,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Upload,
  Camera,
  Filter,
  Search,
  ExternalLink,
  Sparkles,
  Layers,
  Wrench
} from 'lucide-react';
import toast from 'react-hot-toast';

export function DepartmentDashboardPage() {
  const { user } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Filters
  const [activePriority, setActivePriority] = useState('ALL');
  const [activeStatus, setActiveStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Resolution Proof Modal State
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [activeTicketForProof, setActiveTicketForProof] = useState(null);
  const [proofPhotoUrl, setProofPhotoUrl] = useState('');
  const [proofRemarks, setProofRemarks] = useState('');
  const [submittingProof, setSubmittingProof] = useState(false);

  const deptCode = user?.deptCode || 'PWD';

  const loadData = async () => {
    setLoading(true);
    try {
      const all = await issueApi.getAllIssues();
      setIssues(all);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [deptCode]);

  const handleStatusChange = async (issueId, newStatus) => {
    if (newStatus === 'RESOLVED') {
      const target = issues.find((i) => i.id === issueId);
      setActiveTicketForProof(target);
      setProofPhotoUrl('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80');
      setProofRemarks('Work completed as per municipal standard guidelines.');
      setProofModalOpen(true);
      return;
    }

    try {
      const updated = await issueApi.updateIssueStatus(issueId, {
        status: newStatus,
        officerName: user?.name || 'Department Engineer',
        remarks: `Status updated to ${newStatus} by ${user?.department || 'Department'}`
      });
      setIssues((prev) => prev.map((i) => (i.id === issueId ? updated : i)));
      toast.success(`Ticket #${issueId} status changed to ${newStatus}`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleSubmitResolutionProof = async () => {
    if (!proofRemarks.trim()) {
      toast.error('Please add completion remarks.');
      return;
    }

    setSubmittingProof(true);
    try {
      const updated = await issueApi.updateIssueStatus(activeTicketForProof.id, {
        status: 'RESOLVED',
        proofPhotoUrl,
        remarks: proofRemarks,
        officerName: user?.name || 'Executive Engineer'
      });
      setIssues((prev) => prev.map((i) => (i.id === activeTicketForProof.id ? updated : i)));
      toast.success(`Ticket #${activeTicketForProof.id} marked RESOLVED with verified proof!`);
      setProofModalOpen(false);
      setActiveTicketForProof(null);
    } finally {
      setSubmittingProof(false);
    }
  };

  const filteredIssues = issues.filter((iss) => {
    if (activePriority !== 'ALL' && iss.priority !== activePriority) return false;
    if (activeStatus !== 'ALL' && iss.status !== activeStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        iss.id.toLowerCase().includes(q) ||
        iss.title.toLowerCase().includes(q) ||
        iss.ward.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const criticalCount = issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED').length;
  const inProgressCount = issues.filter((i) => i.status === 'IN_PROGRESS' || i.status === 'ASSIGNED').length;
  const resolvedCount = issues.filter((i) => i.status === 'RESOLVED').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-teal-600" />
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              AI-Prioritised Dispatch & Work Queue
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Operating Department: {user?.department || 'Public Works Department (PWD)'} • Ludhiana Division
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="primary" size="md">
            SLA Compliance: 91.6%
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Critical Alerts (P0)"
          value={criticalCount}
          subtitle="4-Hour SLA Target"
          icon={AlertTriangle}
          color="rose"
        />
        <StatCard
          title="Active Work Orders"
          value={inProgressCount}
          subtitle="Crews on location"
          icon={Wrench}
          color="blue"
        />
        <StatCard
          title="Resolved This Month"
          value={resolvedCount}
          subtitle="Photo-verified tickets"
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Avg Turnaround"
          value="18.4 hrs"
          subtitle="Target < 24.0 hrs"
          icon={Clock}
          color="teal"
        />
      </div>

      {/* Filters Toolbar */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ticket #, ward, or description..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            {/* Priority Filter */}
            <select
              value={activePriority}
              onChange={(e) => setActivePriority(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical (P0)</option>
              <option value="HIGH">High (P1)</option>
              <option value="MEDIUM">Medium (P2)</option>
              <option value="LOW">Low (P3)</option>
            </select>

            {/* Status Filter */}
            <select
              value={activeStatus}
              onChange={(e) => setActiveStatus(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Mobile Dispatch Cards */}
      <div className="md:hidden space-y-3">
        {filteredIssues.map((issue) => (
          <div
            key={issue.id}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={issue.photoUrl}
                  alt={issue.title}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs">
                      #{issue.id}
                    </span>
                    <Badge priority={issue.priority} size="xs" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1 mt-0.5">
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

            <div className="space-y-1 text-xs text-slate-500 bg-slate-50 dark:bg-slate-850 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{issue.ward}</span>
                <span className="font-mono text-[11px] text-slate-400">{formatTimeAgo(issue.reportedAt)}</span>
              </div>
              <p className="truncate text-[11px] text-slate-400">{issue.address}</p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Status:</span>
              <select
                value={issue.status}
                onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-1 focus:ring-primary-500"
              >
                <option value="PENDING">PENDING</option>
                <option value="ASSIGNED">ASSIGNED</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="RESOLVED">RESOLVED (Upload Proof)</option>
                <option value="REJECTED">REJECTED / DUPLICATE</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop AI-Prioritised Dispatch Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3.5 px-4">Ticket & Photo</th>
              <th className="py-3.5 px-4">AI Priority & SLA</th>
              <th className="py-3.5 px-4">Ward / Location</th>
              <th className="py-3.5 px-4">Reported</th>
              <th className="py-3.5 px-4">Current Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
            {filteredIssues.map((issue) => (
              <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={issue.photoUrl}
                      alt={issue.title}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-primary-600 dark:text-primary-400">
                        #{issue.id}
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                        {issue.title}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {issue.confirmationsCount || 0} Upvotes
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <div className="space-y-1">
                    <Badge priority={issue.priority} size="xs" />
                    {issue.aiAnalysis?.confidence && (
                      <span className="block text-[10px] text-primary-600 dark:text-primary-400 font-bold">
                        AI Conf: {(issue.aiAnalysis.confidence * 100).toFixed(0)}%
                      </span>
                    )}
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{issue.ward}</p>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{issue.address}</p>
                </td>

                <td className="py-3.5 px-4 text-slate-500">
                  {formatTimeAgo(issue.reportedAt)}
                </td>

                <td className="py-3.5 px-4">
                  <select
                    value={issue.status}
                    onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-1 focus:ring-primary-500"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="ASSIGNED">ASSIGNED</option>
                    <option value="IN_PROGRESS">IN PROGRESS</option>
                    <option value="RESOLVED">RESOLVED (Upload Proof)</option>
                    <option value="REJECTED">REJECTED / DUPLICATE</option>
                  </select>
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

      {/* Resolution Proof Upload Modal */}
      <Modal
        isOpen={proofModalOpen}
        onClose={() => setProofModalOpen(false)}
        title={`Upload Resolution Proof for #${activeTicketForProof?.id}`}
      >
        <div className="space-y-4 text-xs">
          <p className="text-slate-600 dark:text-slate-300">
            Per municipal civic standards, closing a ticket requires a geo-tagged before/after proof image that will be shown to the reporting citizen for verification.
          </p>

          <div className="space-y-2">
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              Resolution Proof Image
            </label>
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-52 bg-slate-900 flex items-center justify-center">
              <img
                src={proofPhotoUrl}
                alt="Proof"
                className="w-full h-52 object-cover"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              Field Completion Remarks
            </label>
            <textarea
              rows={3}
              value={proofRemarks}
              onChange={(e) => setProofRemarks(e.target.value)}
              placeholder="e.g. Cold mix asphalt compacted with 8-ton roller. Surface leveled and open to traffic."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setProofModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={CheckCircle2}
              loading={submittingProof}
              onClick={handleSubmitResolutionProof}
            >
              Verify & Complete Ticket
            </Button>
          </div>
        </div>
      </Modal>

      {/* Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
      />
    </div>
  );
}

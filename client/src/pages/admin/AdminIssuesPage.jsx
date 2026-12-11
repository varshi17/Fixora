import React, { useState, useEffect, useMemo } from 'react';
import { issueApi } from '../../api/issueApi';
import { adminApi } from '../../api/adminApi';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { ISSUE_CATEGORIES, ISSUE_STATUSES } from '../../utils/constants';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import {
  ClipboardList,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Building2,
  MapPin,
  Clock,
  Download,
  Flame,
  ArrowRight,
  ShieldAlert,
  Send
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminIssuesPage() {
  const [issues, setIssues] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [mandalFilter, setMandalFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Escalation Modal
  const [escalateModalOpen, setEscalateModalOpen] = useState(false);
  const [issueToEscalate, setIssueToEscalate] = useState(null);
  const [escalateReason, setEscalateReason] = useState('SLA breach exceeded 48 hours without on-ground resolution.');

  const loadData = async () => {
    setLoading(true);
    try {
      const [allIssues, allDepts] = await Promise.all([
        adminApi.getAllIssues(),
        adminApi.getDepartments()
      ]);
      setIssues(allIssues);
      setDepartments(allDepts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (issueId, newStatus) => {
    try {
      await issueApi.updateIssueStatus(issueId, {
        status: newStatus,
        officerName: 'Dr. Pooja Malhotra, IAS',
        remarks: `Super Admin status override to ${newStatus}`
      });
      setIssues((prev) =>
        prev.map((i) => (i.id === issueId ? { ...i, status: newStatus } : i))
      );
      toast.success(`Admin override: Ticket #${issueId} status changed to ${newStatus}`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleOpenEscalate = (issue) => {
    setIssueToEscalate(issue);
    setEscalateReason('SLA turnaround target breached. Escalating to P0 Critical with direct executive order.');
    setEscalateModalOpen(true);
  };

  const handleConfirmEscalate = async (e) => {
    e.preventDefault();
    try {
      await adminApi.escalateIssue(issueToEscalate.id, escalateReason);
      toast.success(`Issue #${issueToEscalate.id} successfully escalated to P0 Critical!`);
      setEscalateModalOpen(false);
      loadData();
    } catch {
      toast.error('Failed to escalate issue.');
    }
  };

  const filteredIssues = useMemo(() => {
    return issues.filter((iss) => {
      if (statusFilter !== 'ALL') {
        const matchesStatus =
          iss.status === statusFilter ||
          (statusFilter === 'PENDING' && iss.status === 'SUBMITTED') ||
          (statusFilter === 'SUBMITTED' && iss.status === 'PENDING');
        if (!matchesStatus) return false;
      }
      if (priorityFilter !== 'ALL' && iss.priority !== priorityFilter) return false;
      if (categoryFilter !== 'ALL' && iss.category !== categoryFilter) return false;
      if (deptFilter !== 'ALL' && iss.deptCode !== deptFilter) return false;
      if (mandalFilter !== 'ALL' && iss.mandal && !iss.mandal.includes(mandalFilter)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          iss.title.toLowerCase().includes(q) ||
          iss.id.toLowerCase().includes(q) ||
          (iss.ward && iss.ward.toLowerCase().includes(q)) ||
          (iss.address && iss.address.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [issues, statusFilter, priorityFilter, categoryFilter, deptFilter, mandalFilter, searchQuery]);

  const handleExportCSV = () => {
    const headers = ['Ticket ID', 'Title', 'Category', 'Priority', 'Status', 'Department', 'Ward', 'Reported At'];
    const rows = filteredIssues.map((i) => [
      i.id,
      `"${i.title.replace(/"/g, '""')}"`,
      i.category,
      i.priority,
      i.status,
      i.deptCode || 'PWD',
      `"${i.ward || ''}"`,
      i.reportedAt
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `City_Grievances_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${filteredIssues.length} records to CSV format.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <ClipboardList className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Master Citywide Grievances Register</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Complete centralized registry of civic complaints across all 24 wards with administrative escalation authority.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            icon={Download}
            onClick={handleExportCSV}
            className="w-full sm:w-auto justify-center text-xs sm:text-sm font-bold"
          >
            Export Grievances CSV
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ticket #, ward, or description..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">PENDING</option>
              <option value="SUBMITTED">SUBMITTED</option>
              <option value="UNDER_REVIEW">UNDER REVIEW</option>
              <option value="ASSIGNED">ASSIGNED</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
            </select>
          </div>

          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical (P0)</option>
              <option value="HIGH">High (P1)</option>
              <option value="MEDIUM">Medium (P2)</option>
              <option value="LOW">Low (P3)</option>
            </select>
          </div>

          <div>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.code} - {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={mandalFilter}
              onChange={(e) => setMandalFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Mandals</option>
              <option value="West">Ludhiana West</option>
              <option value="South">Ludhiana South</option>
              <option value="East">Ludhiana East</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Mobile Grievances Cards */}
      <div className="md:hidden space-y-3">
        {filteredIssues.map((issue) => (
          <div
            key={issue.id}
            className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={issue.photoUrl}
                  alt={issue.title}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs">
                      #{issue.id}
                    </span>
                    <Badge priority={issue.priority} size="xs" />
                    <span className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-mono text-[10px] font-bold border border-primary-200 dark:border-primary-800">
                      {issue.deptCode || 'PWD'}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2 mt-1">
                    {issue.title}
                  </h4>
                </div>
              </div>

              <button
                onClick={() => setSelectedIssue(issue)}
                className="px-2.5 py-1.5 rounded-xl bg-primary-50 hover:bg-primary-100 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-bold text-xs shrink-0"
              >
                Inspect
              </button>
            </div>

            <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080D1A] p-2.5 rounded-xl border border-slate-100 dark:border-[#334155]">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700 dark:text-slate-300">{issue.ward || 'Ward 12'}</span>
                <span className="font-mono text-[11px] text-slate-400">{formatTimeAgo(issue.reportedAt)}</span>
              </div>
              <p className="truncate text-[11px]">{issue.address}</p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <select
                value={issue.status}
                onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                className="flex-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-slate-50 dark:bg-[#080D1A] text-xs font-bold focus:ring-1 focus:ring-primary-500"
              >
                <option value="SUBMITTED">SUBMITTED</option>
                <option value="UNDER_REVIEW">UNDER REVIEW</option>
                <option value="ASSIGNED">ASSIGNED</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
                <option value="REJECTED">REJECTED</option>
              </select>

              {issue.priority !== 'CRITICAL' && issue.status !== 'RESOLVED' && (
                <button
                  onClick={() => handleOpenEscalate(issue)}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 font-bold text-xs shrink-0"
                >
                  Escalate P0
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Grievances Master Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
        <table className="w-full min-w-[700px] text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-[#080D1A] text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-slate-200 dark:border-[#334155]">
            <tr>
              <th className="py-3.5 px-4">Ticket</th>
              <th className="py-3.5 px-4">AI Priority</th>
              <th className="py-3.5 px-4">Department</th>
              <th className="py-3.5 px-4">Location</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#334155] font-medium">
            {filteredIssues.map((issue) => (
              <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={issue.photoUrl}
                      alt={issue.title}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs sm:text-sm">
                        #{issue.id}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{issue.title}</h4>
                      <p className="text-xs text-slate-400">
                        {issue.category} • {formatTimeAgo(issue.reportedAt)}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <Badge priority={issue.priority} size="xs" />
                </td>

                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-mono text-xs font-bold border border-primary-200 dark:border-primary-800">
                    {issue.deptCode || 'PWD'}
                  </span>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{issue.department}</p>
                </td>

                <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[180px]">
                  <p className="font-bold text-slate-900 dark:text-white truncate">{issue.ward || 'Ward 12'}</p>
                  <p className="text-xs text-slate-400 truncate">{issue.address}</p>
                </td>

                <td className="py-3.5 px-4">
                  <select
                    value={issue.status}
                    onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs font-bold focus:ring-1 focus:ring-primary-500"
                  >
                    <option value="SUBMITTED">SUBMITTED</option>
                    <option value="UNDER_REVIEW">UNDER REVIEW</option>
                    <option value="ASSIGNED">ASSIGNED</option>
                    <option value="IN_PROGRESS">IN PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </td>

                <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                  {issue.priority !== 'CRITICAL' && issue.status !== 'RESOLVED' && (
                    <button
                      onClick={() => handleOpenEscalate(issue)}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 font-bold text-xs transition"
                      title="Admin Emergency Escalation to P0"
                    >
                      Escalate P0
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedIssue(issue)}
                    className="px-3 py-1.5 rounded-lg bg-primary-50 hover:bg-primary-100 dark:bg-primary-950/40 dark:hover:bg-primary-900/60 text-primary-700 dark:text-primary-300 font-bold text-xs transition"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Escalation Modal */}
      <Modal
        isOpen={escalateModalOpen}
        onClose={() => setEscalateModalOpen(false)}
        title={`Escalate Complaint #${issueToEscalate?.id} to P0 Critical`}
      >
        <form onSubmit={handleConfirmEscalate} className="space-y-4 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200">
            <p className="font-bold">Super Admin Executive Order</p>
            <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">
              Escalating to P0 mandates immediate 4-hour SLA remediation and sends high-priority SMS alerts to on-duty field supervisors.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Official Escalation Justification</label>
            <textarea
              rows={3}
              value={escalateReason}
              onChange={(e) => setEscalateReason(e.target.value)}
              required
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setEscalateModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" type="submit" icon={Flame}>
              Execute P0 Escalation
            </Button>
          </div>
        </form>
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

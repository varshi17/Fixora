import React, { useState, useEffect, useMemo } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import { Link, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Search,
  Filter,
  CheckCircle2,
  HardHat,
  AlertTriangle,
  UserCheck,
  Building2,
  ArrowUpDown,
  Eye,
  XCircle,
  Plus,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalIssuesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [wardFilter, setWardFilter] = useState('ALL');
  const [workerFilter, setWorkerFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'priority' | 'critical'

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Modals
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [ticketToAssign, setTicketToAssign] = useState(null);
  const [selectedWorkerId, setSelectedWorkerId] = useState('');
  const [assignInstructions, setAssignInstructions] = useState('');

  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [ticketToReject, setTicketToReject] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [ticketToResolve, setTicketToResolve] = useState(null);
  const [proofPhotoUrl, setProofPhotoUrl] = useState('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800');
  const [proofRemarks, setProofRemarks] = useState('');
  const [submittingProof, setSubmittingProof] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [issueList, workerList] = await Promise.all([
        departmentApi.getIssues(),
        departmentApi.getWorkers()
      ]);
      setIssues(issueList);
      setWorkers(workerList);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filtered and Sorted Issues
  const filteredIssues = useMemo(() => {
    let result = [...issues];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.id.toLowerCase().includes(q) ||
          i.title.toLowerCase().includes(q) ||
          i.address.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== 'ALL') {
      result = result.filter((i) => i.category === categoryFilter);
    }

    if (statusFilter !== 'ALL') {
      result = result.filter((i) => i.status === statusFilter);
    }

    if (priorityFilter !== 'ALL') {
      result = result.filter((i) => i.priority === priorityFilter);
    }

    if (wardFilter !== 'ALL') {
      result = result.filter((i) => i.ward === wardFilter);
    }

    if (workerFilter !== 'ALL') {
      result = result.filter((i) => i.assignedWorker?.name === workerFilter);
    }

    // Sort
    if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.reportedAt) - new Date(b.reportedAt));
    } else if (sortBy === 'priority') {
      const pOrder = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      result.sort((a, b) => (pOrder[b.priority] || 0) - (pOrder[a.priority] || 0));
    } else if (sortBy === 'critical') {
      result.sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
    } else {
      // newest
      result.sort((a, b) => new Date(b.reportedAt) - new Date(a.reportedAt));
    }

    return result;
  }, [issues, searchQuery, categoryFilter, statusFilter, priorityFilter, wardFilter, workerFilter, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredIssues.length / pageSize) || 1;
  const paginatedIssues = filteredIssues.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Status Action Handlers
  const handleAccept = async (issue) => {
    try {
      await departmentApi.updateStatus(issue.id, {
        status: 'UNDER_REVIEW',
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: 'Complaint formally accepted by Zonal Officer and queued for work order dispatch.'
      });
      toast.success(`Complaint #${issue.id} accepted under review!`);
      loadData();
    } catch {
      toast.error('Failed to accept complaint.');
    }
  };

  const handleOpenReject = (issue) => {
    setTicketToReject(issue);
    setRejectReason('Duplicate complaint / Out of municipal jurisdiction.');
    setRejectModalOpen(true);
  };

  const handleConfirmReject = async () => {
    if (!rejectReason.trim()) {
      toast.error('Please specify a rejection reason.');
      return;
    }
    try {
      await departmentApi.updateStatus(ticketToReject.id, {
        status: 'REJECTED',
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: rejectReason
      });
      toast.success(`Complaint #${ticketToReject.id} rejected.`);
      setRejectModalOpen(false);
      setTicketToReject(null);
      loadData();
    } catch {
      toast.error('Failed to reject complaint.');
    }
  };

  const handleOpenAssign = (issue) => {
    setTicketToAssign(issue);
    setSelectedWorkerId(workers[0]?.id || '');
    setAssignInstructions('Inspect site within 2 hours, compact asphalt, and clear hazard.');
    setAssignModalOpen(true);
  };

  const handleConfirmAssign = async () => {
    if (!selectedWorkerId) {
      toast.error('Please choose a field worker.');
      return;
    }
    try {
      await departmentApi.assignWorker(ticketToAssign.id, {
        workerId: selectedWorkerId,
        officerName: user?.name || 'Er. Rajesh Verma',
        instructions: assignInstructions
      });
      toast.success(`Dispatched work order for #${ticketToAssign.id}!`);
      setAssignModalOpen(false);
      setTicketToAssign(null);
      loadData();
    } catch {
      toast.error('Failed to assign field worker.');
    }
  };

  const handleStatusChange = async (issue, newStatus) => {
    if (newStatus === 'RESOLVED') {
      setTicketToResolve(issue);
      setProofPhotoUrl('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800');
      setProofRemarks('Work completed according to municipal standards and site inspected.');
      setProofModalOpen(true);
      return;
    }

    try {
      await departmentApi.updateStatus(issue.id, {
        status: newStatus,
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: `Status updated to ${newStatus}`
      });
      toast.success(`Status changed to ${newStatus}`);
      loadData();
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleConfirmResolve = async () => {
    if (!proofRemarks.trim()) {
      toast.error('Please enter completion remarks.');
      return;
    }
    setSubmittingProof(true);
    try {
      await departmentApi.resolveIssue(ticketToResolve.id, {
        proofPhotoUrl,
        remarks: proofRemarks,
        officerName: user?.name || 'Er. Rajesh Verma',
        completionDate: new Date().toISOString()
      });
      toast.success(`Complaint #${ticketToResolve.id} marked RESOLVED!`);
      setProofModalOpen(false);
      setTicketToResolve(null);
      loadData();
    } finally {
      setSubmittingProof(false);
    }
  };

  // Status Badge Rendering Helper (Per Master Prompt Specs)
  const renderStatusBadge = (status) => {
    const config = {
      SUBMITTED: { label: 'Submitted', bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300' },
      UNDER_REVIEW: { label: 'Under Review', bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300' },
      ASSIGNED: { label: 'Assigned', bg: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-300' },
      IN_PROGRESS: { label: 'In Progress', bg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-300' },
      RESOLVED: { label: 'Resolved', bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300' },
      REJECTED: { label: 'Rejected', bg: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300' }
    }[status] || { label: status, bg: 'bg-slate-100 text-slate-700' };

    return (
      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${config.bg}`}>
        {config.label}
      </span>
    );
  };

  // Priority Badge Rendering Helper (Per Master Prompt Specs)
  const renderPriorityBadge = (priority) => {
    const config = {
      CRITICAL: { label: 'Critical', bg: 'bg-rose-500 text-white' },
      HIGH: { label: 'High', bg: 'bg-orange-500 text-white' },
      MEDIUM: { label: 'Medium', bg: 'bg-amber-500 text-white' },
      LOW: { label: 'Low', bg: 'bg-emerald-500 text-white' }
    }[priority] || { label: priority, bg: 'bg-slate-500 text-white' };

    return (
      <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${config.bg}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Complaint Management Register</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Operating Ward: <strong>{user?.ward || 'Ward 12 - Model Town Market'}</strong> • Division: {user?.department || 'PWD'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-300 text-xs font-bold">
            {filteredIssues.length} Complaints Found
          </span>
        </div>
      </div>

      {/* 2. Filter Toolbar */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] space-y-3 shadow-soft">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search by Complaint ID or title */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by Complaint ID (e.g. FIX-2026-1082), title, or location..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:ring-primary-500"
            />
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort:</span>
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priority">Highest Priority</option>
              <option value="critical">Critical First (AI Score)</option>
            </select>
          </div>
        </div>

        {/* Dropdown Filters Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-100 dark:border-[#334155] text-xs">
          {/* Category */}
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-300 font-medium"
          >
            <option value="ALL">All Categories</option>
            <option value="Potholes">Potholes</option>
            <option value="Garbage">Garbage</option>
            <option value="Streetlights">Streetlights</option>
            <option value="Drainage">Drainage</option>
            <option value="Waterlogging">Waterlogging</option>
            <option value="Water supply">Water supply</option>
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-300 font-medium"
          >
            <option value="ALL">All Statuses</option>
            <option value="SUBMITTED">Submitted</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="REJECTED">Rejected</option>
          </select>

          {/* Priority */}
          <select
            value={priorityFilter}
            onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-300 font-medium"
          >
            <option value="ALL">All Priorities</option>
            <option value="CRITICAL">Critical (Red)</option>
            <option value="HIGH">High (Orange)</option>
            <option value="MEDIUM">Medium (Amber)</option>
            <option value="LOW">Low (Green)</option>
          </select>

          {/* Ward */}
          <select
            value={wardFilter}
            onChange={(e) => { setWardFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-300 font-medium truncate"
          >
            <option value="ALL">All Wards</option>
            <option value="Ward 12 - Model Town Market">Ward 12 - Model Town</option>
            <option value="Ward 7 - Sarabha Nagar">Ward 7 - Sarabha Nagar</option>
            <option value="Ward 15 - Dugri Phase 1 & 2">Ward 15 - Dugri</option>
            <option value="Ward 4 - Civil Lines">Ward 4 - Civil Lines</option>
            <option value="Ward 1 - Chaura Bazaar / Clock Tower">Ward 1 - Chaura Bazaar</option>
          </select>

          {/* Assigned Worker */}
          <select
            value={workerFilter}
            onChange={(e) => { setWorkerFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-700 dark:text-slate-300 font-medium"
          >
            <option value="ALL">All Workers</option>
            {workers.map((w) => (
              <option key={w.id} value={w.name}>{w.name}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* 3. Mobile Complaints Cards Stream */}
      <div className="md:hidden space-y-3">
        {paginatedIssues.map((issue) => (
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
                    <Link
                      to={`/local/issues/${issue.id}`}
                      className="font-mono font-bold text-primary-600 dark:text-primary-400 text-xs hover:underline"
                    >
                      #{issue.id}
                    </Link>
                    {renderPriorityBadge(issue.priority)}
                    {renderStatusBadge(issue.status)}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2 mt-1">
                    {issue.title}
                  </h4>
                </div>
              </div>

              <Link
                to={`/local/issues/${issue.id}`}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0"
                title="View Details"
              >
                <Eye className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080D1A] p-2.5 rounded-xl border border-slate-100 dark:border-[#334155]">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{issue.category}</span>
                <span className="font-mono text-[11px] text-slate-400">{formatTimeAgo(issue.reportedAt)}</span>
              </div>
              <p className="flex items-center gap-1 text-[11px] truncate">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{issue.address}</span>
              </p>
              <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 dark:border-slate-800">
                <span className="text-[11px]">Worker:</span>
                {issue.assignedWorker ? (
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1">
                    <HardHat className="w-3.5 h-3.5 text-amber-500" />
                    {typeof issue.assignedWorker === 'string' ? issue.assignedWorker.split('(')[0].trim() : (issue.assignedWorker.name || 'Assigned')}
                  </span>
                ) : (
                  <button
                    onClick={() => handleOpenAssign(issue)}
                    className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 text-[11px] font-bold border border-primary-200 dark:border-primary-800"
                  >
                    + Assign Field Worker
                  </button>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-between gap-2 pt-1">
              {issue.status === 'SUBMITTED' && (
                <button
                  onClick={() => handleAccept(issue)}
                  className="px-3 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs"
                >
                  Accept
                </button>
              )}

              <select
                value={issue.status}
                onChange={(e) => handleStatusChange(issue, e.target.value)}
                className="flex-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-slate-50 dark:bg-[#080D1A] text-xs font-bold focus:ring-1 focus:ring-primary-500"
              >
                <option value="SUBMITTED">Submitted</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="ASSIGNED">Assigned</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved (Proof)</option>
                <option value="REJECTED">Reject</option>
              </select>

              {issue.status !== 'REJECTED' && issue.status !== 'RESOLVED' && (
                <button
                  onClick={() => handleOpenReject(issue)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-[#334155]"
                  title="Reject Complaint"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 4. Desktop Professional Data Table */}
      <div className="hidden md:block overflow-x-auto rounded-3xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
        <table className="w-full min-w-[900px] text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-[#080D1A] text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-slate-200 dark:border-[#334155]">
            <tr>
              <th className="py-4 px-4">Complaint ID</th>
              <th className="py-4 px-4">Photograph</th>
              <th className="py-4 px-4">Issue Title</th>
              <th className="py-4 px-4">Category</th>
              <th className="py-4 px-4">Location & Ward</th>
              <th className="py-4 px-4">Priority</th>
              <th className="py-4 px-4">Reported</th>
              <th className="py-4 px-4">Assigned Worker</th>
              <th className="py-4 px-4">Status</th>
              <th className="py-4 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#334155] font-medium">
            {paginatedIssues.map((issue) => (
              <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                {/* ID */}
                <td className="py-4 px-4 font-mono font-bold text-primary-600 dark:text-primary-400">
                  <Link to={`/local/issues/${issue.id}`} className="hover:underline">
                    #{issue.id}
                  </Link>
                </td>

                {/* Photograph */}
                <td className="py-4 px-4">
                  <img
                    src={issue.photoUrl}
                    alt={issue.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-[#334155] shrink-0 shadow-xs"
                  />
                </td>

                {/* Title */}
                <td className="py-4 px-4 max-w-[220px]">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                    {issue.title}
                  </h4>
                  <span className="text-xs text-slate-400 block mt-0.5">
                    {issue.confirmationsCount || 0} Confirmations
                  </span>
                </td>

                {/* Category */}
                <td className="py-4 px-4">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-xs text-slate-700 dark:text-slate-300">
                    {issue.category}
                  </span>
                </td>

                {/* Location & Ward */}
                <td className="py-4 px-4 max-w-[170px]">
                  <p className="font-bold text-slate-900 dark:text-white text-sm truncate">{issue.ward}</p>
                  <p className="text-xs text-slate-400 truncate">{issue.address}</p>
                </td>

                {/* Priority */}
                <td className="py-4 px-4">
                  {renderPriorityBadge(issue.priority)}
                </td>

                {/* Date */}
                <td className="py-4 px-4 text-slate-500 font-mono text-xs whitespace-nowrap">
                  {formatTimeAgo(issue.reportedAt)}
                </td>

                {/* Assigned Worker */}
                <td className="py-4 px-4">
                  {issue.assignedWorker ? (
                    <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm">
                      <HardHat className="w-4 h-4 text-amber-500 shrink-0" />
                      <span className="truncate max-w-[130px]">
                        {typeof issue.assignedWorker === 'string' ? issue.assignedWorker.split('(')[0].trim() : (issue.assignedWorker.name || 'Assigned')}
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleOpenAssign(issue)}
                      className="px-2.5 py-1 rounded-lg bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 text-xs font-bold border border-primary-200 dark:border-primary-800 hover:bg-primary-100"
                    >
                      + Assign
                    </button>
                  )}
                </td>

                {/* Status */}
                <td className="py-4 px-4">
                  {renderStatusBadge(issue.status)}
                </td>

                {/* Actions Dropdown / Menu */}
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      to={`/local/issues/${issue.id}`}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>

                    {issue.status === 'SUBMITTED' && (
                      <button
                        onClick={() => handleAccept(issue)}
                        className="px-2 py-1 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-bold text-[10px]"
                        title="Accept Complaint"
                      >
                        Accept
                      </button>
                    )}

                    <select
                      value={issue.status}
                      onChange={(e) => handleStatusChange(issue, e.target.value)}
                      className="px-2 py-1 rounded-lg border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-[11px] font-bold focus:ring-1 focus:ring-primary-500"
                    >
                      <option value="SUBMITTED">Submitted</option>
                      <option value="UNDER_REVIEW">Under Review</option>
                      <option value="ASSIGNED">Assigned</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="RESOLVED">Resolved (Proof)</option>
                      <option value="REJECTED">Reject</option>
                    </select>

                    {issue.status !== 'REJECTED' && issue.status !== 'RESOLVED' && (
                      <button
                        onClick={() => handleOpenReject(issue)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
                        title="Reject Complaint"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
        <div>
          Showing {Math.min(filteredIssues.length, (currentPage - 1) * pageSize + 1)} to{' '}
          {Math.min(filteredIssues.length, currentPage * pageSize)} of {filteredIssues.length} total complaints
        </div>

        <div className="flex items-center gap-1.5">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-[#334155] disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
            <button
              key={pg}
              onClick={() => setCurrentPage(pg)}
              className={`w-8 h-8 rounded-xl font-bold transition ${
                currentPage === pg
                  ? 'bg-primary-600 text-white shadow-xs'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {pg}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-[#334155] disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. Assign Worker Modal */}
      <Modal isOpen={assignModalOpen} onClose={() => setAssignModalOpen(false)} title={`Assign Field Worker for #${ticketToAssign?.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            Assign an on-duty field technician from {user?.department || 'PWD'} to resolve the reported hazard at {ticketToAssign?.address}.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Select Field Worker</label>
            <select
              value={selectedWorkerId}
              onChange={(e) => setSelectedWorkerId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] font-bold text-xs"
            >
              {workers.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} ({w.designation}) • {w.currentWorkload || 0} Active Tasks • {w.status}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Official Instructions / Work Order Notes</label>
            <textarea
              rows={3}
              value={assignInstructions}
              onChange={(e) => setAssignInstructions(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" icon={HardHat} onClick={handleConfirmAssign}>
              Dispatch Worker
            </Button>
          </div>
        </div>
      </Modal>

      {/* 6. Reject Complaint Modal */}
      <Modal isOpen={rejectModalOpen} onClose={() => setRejectModalOpen(false)} title={`Reject Complaint #${ticketToReject?.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p className="text-rose-600 dark:text-rose-400 font-semibold">
            Warning: Rejecting this complaint will decline the citizen request and log official reasons on their tracking timeline.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Reason for Rejection</label>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Complaint lies outside Municipal Corporation jurisdiction or duplicates ticket #FIX-2026-1082."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" icon={XCircle} onClick={handleConfirmReject}>
              Confirm Rejection
            </Button>
          </div>
        </div>
      </Modal>

      {/* 7. Resolution Proof Modal */}
      <Modal isOpen={proofModalOpen} onClose={() => setProofModalOpen(false)} title={`Upload Resolution Proof for #${ticketToResolve?.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            Official government resolution protocol: Upload proof photo and inspection remarks before closing complaint.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Resolution Proof Photo</label>
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-[#334155] max-h-48 bg-slate-900 flex items-center justify-center">
              <img src={proofPhotoUrl} alt="Proof" className="w-full h-48 object-cover" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Official Remarks</label>
            <textarea
              rows={3}
              value={proofRemarks}
              onChange={(e) => setProofRemarks(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setProofModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" icon={CheckCircle2} loading={submittingProof} onClick={handleConfirmResolve}>
              Verify & Resolve
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

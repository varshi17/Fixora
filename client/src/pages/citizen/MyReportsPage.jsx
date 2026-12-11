import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { issueApi } from '../../api/issueApi';
import { IssueCard } from '../../components/issues/IssueCard';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { EmptyState } from '../../components/ui/EmptyState';
import { IssueCardSkeleton } from '../../components/ui/Skeleton';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import {
  Search,
  LayoutGrid,
  List,
  Filter,
  Plus,
  ArrowUpDown,
  FileQuestion,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function MyReportsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Filters & Controls
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStatus, setActiveStatus] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');
  const [layoutMode, setLayoutMode] = useState('grid'); // 'grid' | 'list'

  const loadIssues = async () => {
    try {
      // Strictly load ONLY this citizen's reports
      const data = await issueApi.getMyIssues(user?.id, user?.email);
      setIssues(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssues();
  }, [user?.id, user?.email]);

  const handleConfirm = async (id) => {
    const updated = await issueApi.confirmIssue(id);
    setIssues((prev) => prev.map((i) => (i.id === id ? updated : i)));
    if (selectedIssue?.id === id) setSelectedIssue(updated);
  };

  const handleStatusUpdate = async (id, updatePayload) => {
    const updated = await issueApi.updateIssueStatus(id, updatePayload);
    setIssues((prev) => prev.map((i) => (i.id === id ? updated : i)));
    if (selectedIssue?.id === id) setSelectedIssue(updated);
  };

  const filteredIssues = useMemo(() => {
    let result = [...issues];

    // Status filter
    if (activeStatus !== 'ALL') {
      result = result.filter((i) => i.status === activeStatus);
    }

    // Category filter
    if (selectedCategory !== 'ALL') {
      result = result.filter((i) => i.category === selectedCategory);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.address.toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q)
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.reportedAt) - new Date(a.reportedAt);
      if (sortBy === 'oldest') return new Date(a.reportedAt) - new Date(b.reportedAt);
      if (sortBy === 'upvotes') return (b.confirmationsCount || 0) - (a.confirmationsCount || 0);
      return 0;
    });

    return result;
  }, [issues, activeStatus, selectedCategory, searchQuery, sortBy]);

  const statusTabs = [
    { id: 'ALL', label: 'All My Reports', count: issues.length },
    { id: 'PENDING', label: 'Pending', count: issues.filter((i) => i.status === 'PENDING').length },
    { id: 'IN_PROGRESS', label: 'In Progress', count: issues.filter((i) => i.status === 'IN_PROGRESS' || i.status === 'ASSIGNED').length },
    { id: 'RESOLVED', label: 'Resolved', count: issues.filter((i) => i.status === 'RESOLVED').length }
  ];

  return (
    <div className="w-full space-y-6">
      {/* Privacy Guard Notice */}
      <div className="p-3.5 rounded-2xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800/60 flex items-center gap-2 text-xs text-primary-800 dark:text-primary-300 font-medium">
        <Lock className="w-4 h-4 text-primary-600 shrink-0" />
        <span>Privacy Notice: You only have access to reports filed by your citizen account. Complaints filed by others are restricted to Panchayath officials.</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            My Submitted Complaints ({issues.length})
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track real-time progress, Grama Panchayath work orders, and resolution proofs.
          </p>
        </div>

        <Button
          size="sm"
          variant="primary"
          icon={Plus}
          onClick={() => navigate('/citizen/report')}
          className="font-bold text-xs"
        >
          File New Complaint
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-3">
        {/* Status Tabs */}
        <Tabs tabs={statusTabs} activeTab={activeStatus} onChange={setActiveStatus} />

        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your reports by ticket #, landmark, or description..."
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto justify-between md:justify-end">
            {/* Category Dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="flex-1 sm:flex-initial min-w-[130px] px-3 py-2 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-primary-500"
            >
              <option value="ALL">All Categories</option>
              {ISSUE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-initial min-w-[120px] px-3 py-2 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-primary-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="upvotes">Most Upvoted</option>
            </select>

            {/* Grid / List Toggle */}
            <div className="flex items-center border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-0.5 bg-white dark:bg-[#111827] shrink-0">
              <button
                onClick={() => setLayoutMode('grid')}
                className={`p-1.5 rounded-lg transition ${
                  layoutMode === 'grid'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
                title="Grid layout"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLayoutMode('list')}
                className={`p-1.5 rounded-lg transition ${
                  layoutMode === 'list'
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
                title="List layout"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Stream */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <IssueCardSkeleton />
          <IssueCardSkeleton />
          <IssueCardSkeleton />
          <IssueCardSkeleton />
        </div>
      ) : filteredIssues.length === 0 ? (
        <EmptyState
          icon={FileQuestion}
          title="No personal reports found"
          description={
            searchQuery
              ? `No complaints found matching "${searchQuery}".`
              : 'You have not submitted any complaints in this status category.'
          }
          actionLabel="File a New Issue"
          onAction={() => navigate('/citizen/report')}
        />
      ) : (
        <div
          className={
            layoutMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
              : 'space-y-3'
          }
        >
          {filteredIssues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              layout={layoutMode}
              onClick={(iss) => setSelectedIssue(iss)}
              onConfirm={handleConfirm}
            />
          ))}
        </div>
      )}

      {/* Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
        onConfirm={handleConfirm}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
}

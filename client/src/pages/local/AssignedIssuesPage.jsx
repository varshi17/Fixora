import React, { useState, useEffect } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatTimeAgo } from '../../utils/formatters';
import {
  CheckSquare,
  Search,
  Filter,
  UserCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Phone,
  HardHat,
  MapPin,
  Camera,
  Check,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export function AssignedIssuesPage() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTicket, setActiveTicket] = useState(null);
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [proofPhotoUrl, setProofPhotoUrl] = useState('');
  const [proofRemarks, setProofRemarks] = useState('');
  const [submittingProof, setSubmittingProof] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const all = await departmentApi.getDepartmentIssues();
      // Filter for issues that are Assigned or In Progress
      const assigned = all.filter((i) => i.status === 'ASSIGNED' || i.status === 'IN_PROGRESS');
      setIssues(assigned);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStartWork = async (id) => {
    try {
      await departmentApi.updateStatus(id, 'IN_PROGRESS', 'Field technician has commenced on-site repair.');
      toast.success(`Ticket #${id} marked as IN PROGRESS`);
      loadData();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleOpenResolve = (issue) => {
    setActiveTicket(issue);
    setProofPhotoUrl('https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?w=800'); // sample proof preview
    setProofRemarks('Work inspected and verified by Sub-Divisional Engineer. Civic hazard resolved according to municipal guidelines.');
    setProofModalOpen(true);
  };

  const handleSubmitProof = async () => {
    if (!activeTicket) return;
    setSubmittingProof(true);
    try {
      await departmentApi.uploadResolutionProof(
        activeTicket.id,
        proofPhotoUrl,
        proofRemarks
      );
      toast.success(`Resolution proof submitted for #${activeTicket.id}. Ticket closed!`);
      setProofModalOpen(false);
      setActiveTicket(null);
      loadData();
    } catch {
      toast.error('Failed to submit resolution proof');
    } finally {
      setSubmittingProof(false);
    }
  };

  const filtered = issues.filter((iss) => {
    const q = searchQuery.toLowerCase();
    const workerMatch = iss.assignedWorker?.name?.toLowerCase().includes(q) || false;
    const titleMatch = iss.title.toLowerCase().includes(q);
    const idMatch = iss.id.toLowerCase().includes(q);
    const wardMatch = iss.ward?.toLowerCase().includes(q) || false;
    return workerMatch || titleMatch || idMatch || wardMatch;
  });

  if (loading) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-500 font-bold">Loading assigned department work orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Assigned Work Orders & Active Tasks</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Active field assignments dispatched to ground crew across Ward 12.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-300 text-xs font-bold font-mono">
          {filtered.length} Active Work Orders
        </span>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by worker, ticket #, or location..."
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:ring-primary-500"
        />
      </div>

      {/* Grid of Assigned Work Orders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((issue) => (
          <Card key={issue.id} className="p-5 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-xs sm:text-sm text-primary-600 dark:text-primary-400">#{issue.id}</span>
                <Badge priority={issue.priority} size="xs" />
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-slate-100 dark:bg-[#080D1A] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#334155]">
                  {issue.category}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">{formatTimeAgo(issue.reportedAt)}</span>
            </div>

            <div className="flex gap-3">
              <img
                src={issue.photoUrl}
                alt={issue.title}
                className="w-16 h-16 rounded-xl object-cover border border-[#E2E8F0] dark:border-[#334155] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-2">
                  {issue.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{issue.address}</span>
                </p>
              </div>
            </div>

            {/* Worker Assigned Info Strip */}
            <div className="p-3 rounded-2xl bg-primary-50/70 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800/60 flex items-center justify-between text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-primary-600 text-white shrink-0">
                  <HardHat className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-primary-700 dark:text-primary-300 uppercase tracking-wider block">Assigned Technician</span>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">{issue.assignedWorker?.name || 'Surjit Kumar'}</p>
                </div>
              </div>

              {issue.assignedWorker?.phone && (
                <a
                  href={`tel:${issue.assignedWorker.phone}`}
                  className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#111827] text-primary-700 dark:text-primary-300 font-bold border border-primary-200 dark:border-primary-800 flex items-center gap-1 hover:bg-primary-50"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call</span>
                </a>
              )}
            </div>

            {/* Actions Toolbar */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="font-bold text-slate-500">
                Status: <strong className="text-blue-600">{issue.status}</strong>
              </span>

              <div className="flex gap-2">
                {issue.status === 'ASSIGNED' && (
                  <button
                    onClick={() => handleStartWork(issue.id)}
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition"
                  >
                    Start Work
                  </button>
                )}

                <button
                  onClick={() => handleOpenResolve(issue)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark Resolved</span>
                </button>

                <Link
                  to={`/local/issues/${issue.id}`}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#080D1A] dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-transparent dark:border-[#334155] font-bold text-xs transition"
                >
                  Details
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Resolution Proof Modal */}
      <Modal isOpen={proofModalOpen} onClose={() => setProofModalOpen(false)} title={`Upload Resolution Proof for #${activeTicket?.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            Attach completion proof photograph and enter official handover remarks before closing the complaint.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Proof Photo</label>
            <div className="rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#334155] max-h-48 bg-slate-900 flex items-center justify-center">
              <img src={proofPhotoUrl} alt="Proof" className="w-full h-48 object-cover" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Completion Remarks</label>
            <textarea
              rows={3}
              value={proofRemarks}
              onChange={(e) => setProofRemarks(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setProofModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" icon={CheckCircle2} loading={submittingProof} onClick={handleSubmitProof}>
              Complete & Resolve
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { departmentApi } from '../../api/departmentApi';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { formatDate, formatTimeAgo } from '../../utils/formatters';
import {
  ArrowLeft,
  Building2,
  HardHat,
  CheckCircle2,
  Clock,
  Sparkles,
  MapPin,
  AlertTriangle,
  UserCheck,
  Upload,
  User,
  ThumbsUp,
  XCircle,
  Play,
  RotateCcw,
  Check,
  Shield,
  Phone
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalIssueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [issue, setIssue] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Resolution Proof Modal
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [proofPhotoUrl, setProofPhotoUrl] = useState('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800');
  const [proofRemarks, setProofRemarks] = useState('');
  const [completionDate, setCompletionDate] = useState(new Date().toISOString().split('T')[0]);
  const [submittingProof, setSubmittingProof] = useState(false);

  // Assign Worker Modal
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedWorkerId, setSelectedWorkerId] = useState('');
  const [assignInstructions, setAssignInstructions] = useState('');

  // Reject Modal
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('Duplicate report / Non-municipal jurisdiction.');

  useEffect(() => {
    if (!id) return;
    Promise.all([
      departmentApi.getIssueById(id),
      departmentApi.getWorkers()
    ]).then(([issueData, workerList]) => {
      setIssue(issueData);
      setWorkers(workerList);
      if (workerList.length > 0) setSelectedWorkerId(workerList[0].id);
    }).finally(() => setLoading(false));
  }, [id]);

  const refreshIssue = async () => {
    const updated = await departmentApi.getIssueById(id);
    setIssue(updated);
  };

  // Official Actions
  const handleAccept = async () => {
    try {
      await departmentApi.updateStatus(issue.id, {
        status: 'UNDER_REVIEW',
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: 'Complaint formally accepted by Zonal Officer and queued for work order dispatch.'
      });
      toast.success('Complaint accepted under review!');
      refreshIssue();
    } catch {
      toast.error('Failed to accept complaint.');
    }
  };

  const handleStartWork = async () => {
    try {
      await departmentApi.updateStatus(issue.id, {
        status: 'IN_PROGRESS',
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: 'Repair equipment dispatched. On-ground rectification work actively in progress.'
      });
      toast.success('Work marked IN PROGRESS!');
      refreshIssue();
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleConfirmAssign = async () => {
    if (!selectedWorkerId) {
      toast.error('Please choose a field worker.');
      return;
    }
    try {
      await departmentApi.assignWorker(issue.id, {
        workerId: selectedWorkerId,
        officerName: user?.name || 'Er. Rajesh Verma',
        instructions: assignInstructions
      });
      toast.success('Work order assigned to field technician!');
      setAssignModalOpen(false);
      refreshIssue();
    } catch {
      toast.error('Failed to assign worker.');
    }
  };

  const handleConfirmReject = async () => {
    if (!rejectReason.trim()) {
      toast.error('Please state rejection reason.');
      return;
    }
    try {
      await departmentApi.updateStatus(issue.id, {
        status: 'REJECTED',
        officerName: user?.name || 'Er. Rajesh Verma',
        remarks: rejectReason
      });
      toast.success('Complaint rejected and logged.');
      setRejectModalOpen(false);
      refreshIssue();
    } catch {
      toast.error('Failed to reject complaint.');
    }
  };

  const handleConfirmResolve = async () => {
    if (!proofRemarks.trim()) {
      toast.error('Please add resolution remarks.');
      return;
    }
    setSubmittingProof(true);
    try {
      await departmentApi.resolveIssue(issue.id, {
        proofPhotoUrl,
        remarks: proofRemarks,
        officerName: user?.name || 'Er. Rajesh Verma',
        completionDate: completionDate ? new Date(completionDate).toISOString() : new Date().toISOString()
      });
      toast.success('Complaint verified and marked RESOLVED!');
      setProofModalOpen(false);
      refreshIssue();
    } finally {
      setSubmittingProof(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-500 font-bold">Loading government ticket #{id}...</p>
      </div>
    );
  }

  if (!issue) {
    return (
      <div className="text-center py-16 space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Ticket Not Found</h2>
        <Button variant="primary" size="sm" onClick={() => navigate('/local/issues')}>
          Back to Queue
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back button & Action summary */}
      <div className="flex items-center justify-between">
        <Link
          to="/local/issues"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-primary-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Issue Register</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 px-2.5 py-1 rounded-lg border border-primary-200 dark:border-primary-800">
            Ward: {issue.ward}
          </span>
        </div>
      </div>

      {/* Main Container Card */}
      <Card className="p-6 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-6">
        {/* Top Header Badge Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-[#334155] pb-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-mono text-base font-extrabold text-primary-600 dark:text-primary-400">
              #{issue.id}
            </span>
            <Badge priority={issue.priority} size="sm" />
            <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
              {issue.status}
            </span>
            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              AI Score: {issue.aiScore}/100
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 font-medium">
            <Clock className="w-4 h-4" />
            <span>Reported {formatDate(issue.reportedAt)} ({formatTimeAgo(issue.reportedAt)})</span>
          </div>
        </div>

        {/* SECTION A: Complaint Information */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Section A • Complaint Overview
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              {issue.title}
            </h1>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed bg-slate-50 dark:bg-[#080D1A] p-4 rounded-2xl border border-slate-100 dark:border-[#334155]">
            {issue.description}
          </p>

          {/* Citizen Uploaded Photograph vs Resolution Proof */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Citizen-Uploaded Evidence Photo
              </span>
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[#334155] aspect-video bg-slate-900 flex items-center justify-center">
                <img src={issue.photoUrl} alt="Citizen report" className="w-full h-full object-cover" />
              </div>
            </div>

            {issue.resolutionProof ? (
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Department Resolution Proof</span>
                </span>
                <div className="rounded-2xl overflow-hidden border border-emerald-500/50 aspect-video bg-slate-900 flex items-center justify-center">
                  <img src={issue.resolutionProof.photoUrl} alt="Resolution Proof" className="w-full h-full object-cover" />
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Location & GPS Geotag
                </span>
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-[#334155] bg-slate-50 dark:bg-slate-900/60 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <MapPin className="w-4 h-4 text-primary-600 shrink-0" />
                    <span>{issue.address || 'Address registered on complaint'}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono flex items-center gap-3">
                    <span>Lat: {issue.lat ? Number(issue.lat).toFixed(5) : 'N/A'}</span>
                    <span>Lng: {issue.lng ? Number(issue.lng).toFixed(5) : 'N/A'}</span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    {issue.ward && <span>Ward: {issue.ward}</span>}
                    {issue.mandal && <span>• Mandal: {issue.mandal}</span>}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION B: AI Analysis Card */}
        <div className="p-5 rounded-3xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 space-y-3">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Section B • Fixora AI Triage & Risk Prediction</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 text-xs uppercase font-mono">
              Simulated Demo Prediction
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#080D1A] border border-amber-200 dark:border-amber-900/60">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">Predicted Category</span>
              <span className="font-bold text-slate-900 dark:text-white mt-1 block">{issue.category}</span>
              <span className="text-xs text-primary-600 dark:text-primary-400 font-semibold">{issue.confidence || 96}% confidence</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#080D1A] border border-amber-200 dark:border-amber-900/60">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">AI Priority Score</span>
              <span className="font-bold text-rose-500 font-mono text-base block mt-1">{issue.aiScore || 85} / 100</span>
              <span className="text-xs text-slate-500">Tier: {issue.priority}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#080D1A] border border-amber-200 dark:border-amber-900/60">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">Suggested Authority</span>
              <span className="font-bold text-slate-900 dark:text-white mt-1 block">{issue.deptCode || 'PWD'}</span>
              <span className="text-xs text-slate-500 truncate block">{issue.department}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#080D1A] border border-amber-200 dark:border-amber-900/60">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">Public Impact</span>
              <span className="font-bold text-slate-900 dark:text-white mt-1 block">
                ~{issue.affectedCitizensEstimated?.toLocaleString() || 1200} Residents
              </span>
              <span className="text-xs text-emerald-600 font-medium">{issue.duplicateReportsCount || 0} Duplicates</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed pt-1">
            <strong>Public Safety Assessment:</strong> {issue.publicSafetyImpact || 'Evaluated for road traffic hazard, pedestrian danger, and public health impact.'}
          </p>
        </div>

        {/* SECTION C & D: Location & Citizen Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Section C: Location Details */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
              Section C • Location & Geographical Scope
            </span>
            <div className="text-xs sm:text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
              <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                <span>{issue.address}</span>
              </p>
              <p>Ward: <strong>{issue.ward}</strong></p>
              <p>Mandal / Sub-Division: <strong>{issue.mandal}</strong></p>
              <p className="font-mono text-xs text-slate-500">GPS: {issue.lat}, {issue.lng}</p>
            </div>
          </div>

          {/* Section D: Citizen Information (Privacy Protected) */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
              Section D • Citizen Reporter Information
            </span>
            <div className="flex items-center gap-3">
              <img
                src={issue.reportedBy?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                alt="Citizen"
                className="w-11 h-11 rounded-2xl object-cover border border-slate-300 dark:border-slate-700"
              />
              <div className="text-xs sm:text-sm">
                <h4 className="font-bold text-slate-900 dark:text-white">{issue.reportedBy?.name || 'Aarav Sharma'}</h4>
                <p className="text-xs text-slate-500">Phone: {issue.reportedBy?.phone || '+91 98765 *****'} (Redacted for privacy)</p>
                <div className="flex items-center gap-1 text-primary-600 dark:text-primary-400 font-semibold text-xs mt-0.5">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{issue.confirmationsCount || 1} Citizens Confirmed this issue</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION E: Status Timeline */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
            Section E • Official Status Timeline & Audit Trail
          </span>

          <div className="space-y-3 pl-2 border-l-2 border-primary-500/30 ml-2">
            {(issue.timeline || []).map((step, idx) => (
              <div key={idx} className="relative pl-5 text-xs sm:text-sm space-y-0.5">
                <span className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-primary-600 border-2 border-white dark:border-[#111827]" />
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{step.title}</span>
                  <span className="text-xs font-mono text-slate-400">{formatTimeAgo(step.timestamp)}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{step.remarks}</p>
                <span className="text-xs text-slate-400 block">Actor: <strong>{step.actor}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION F: Official Actions Toolbar */}
        <div className="p-5 rounded-3xl bg-slate-100 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-primary-600 dark:text-primary-400 block">
            Section F • Government Officer Actions
          </span>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
            {/* Accept Complaint */}
            {issue.status === 'SUBMITTED' && (
              <Button
                variant="primary"
                size="sm"
                icon={Check}
                onClick={handleAccept}
                className="w-full sm:w-auto text-xs font-bold justify-center"
              >
                Accept Complaint
              </Button>
            )}

            {/* Assign Worker */}
            <Button
              variant="outline"
              size="sm"
              icon={HardHat}
              onClick={() => setAssignModalOpen(true)}
              className="w-full sm:w-auto text-xs font-bold justify-center"
            >
              {issue.assignedWorker ? 'Reassign Worker' : 'Assign Field Worker'}
            </Button>

            {/* Start Work / Mark In Progress */}
            {issue.status === 'ASSIGNED' && (
              <Button
                variant="primary"
                size="sm"
                icon={Play}
                onClick={handleStartWork}
                className="w-full sm:w-auto text-xs font-bold bg-blue-600 hover:bg-blue-500 justify-center"
              >
                Mark In Progress
              </Button>
            )}

            {/* Mark Resolved */}
            {issue.status !== 'RESOLVED' && (
              <Button
                variant="primary"
                size="sm"
                icon={CheckCircle2}
                onClick={() => setProofModalOpen(true)}
                className="w-full sm:w-auto text-xs font-bold bg-emerald-600 hover:bg-emerald-500 justify-center"
              >
                Mark Resolved (Upload Proof)
              </Button>
            )}

            {/* Reject Complaint */}
            {issue.status !== 'REJECTED' && issue.status !== 'RESOLVED' && (
              <Button
                variant="danger"
                size="sm"
                icon={XCircle}
                onClick={() => setRejectModalOpen(true)}
                className="w-full sm:w-auto text-xs font-bold justify-center"
              >
                Reject Complaint
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Resolution Proof Upload Modal */}
      <Modal isOpen={proofModalOpen} onClose={() => setProofModalOpen(false)} title={`Upload Resolution Proof for #${issue.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            Official civic resolution requirement: Upload a before/after photo proof and complete official remarks before closing this complaint.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Completion Proof Image URL</label>
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-[#334155] max-h-48 bg-slate-900 flex items-center justify-center">
              <img src={proofPhotoUrl} alt="Proof" className="w-full h-48 object-cover" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Completion Date</label>
            <input
              type="date"
              value={completionDate}
              onChange={(e) => setCompletionDate(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Official Resolution Remarks</label>
            <textarea
              rows={3}
              value={proofRemarks}
              onChange={(e) => setProofRemarks(e.target.value)}
              placeholder="e.g. Cold mix asphalt compacted with 8-ton roller. Surface leveled and open to vehicular traffic."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setProofModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={CheckCircle2}
              loading={submittingProof}
              onClick={handleConfirmResolve}
            >
              Verify & Complete Grievance
            </Button>
          </div>
        </div>
      </Modal>

      {/* Assign Field Worker Modal */}
      <Modal isOpen={assignModalOpen} onClose={() => setAssignModalOpen(false)} title={`Assign Field Worker for #${issue.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p>
            Choose an on-duty field technician to dispatch to {issue.address}.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Select Worker</label>
            <select
              value={selectedWorkerId}
              onChange={(e) => setSelectedWorkerId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-bold"
            >
              {workers.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} ({w.designation}) • {w.currentWorkload || 0} tasks • {w.status}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Work Order Instructions</label>
            <textarea
              rows={3}
              value={assignInstructions}
              onChange={(e) => setAssignInstructions(e.target.value)}
              placeholder="Provide exact task instructions and equipment required..."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" icon={HardHat} onClick={handleConfirmAssign}>
              Confirm Dispatch
            </Button>
          </div>
        </div>
      </Modal>

      {/* Reject Modal */}
      <Modal isOpen={rejectModalOpen} onClose={() => setRejectModalOpen(false)} title={`Reject Complaint #${issue.id}`}>
        <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <p className="text-rose-600 font-semibold">
            Warning: State official justification for rejecting this citizen grievance.
          </p>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-900 dark:text-white">Official Rejection Reason</label>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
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
    </div>
  );
}

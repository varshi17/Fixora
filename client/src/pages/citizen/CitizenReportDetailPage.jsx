import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { issueApi } from '../../api/issueApi';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Timeline } from '../../components/ui/Timeline';
import { formatDate, formatTimeAgo } from '../../utils/formatters';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Sparkles,
  Building2,
  CheckCircle2,
  ThumbsUp,
  Share2,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';

export function CitizenReportDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    issueApi.getIssueById(id)
      .then((data) => {
        setIssue(data);
        setError(null);
      })
      .catch((err) => {
        setError('Complaint ticket not found.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleConfirm = async () => {
    if (!issue) return;
    const updated = await issueApi.confirmIssue(issue.id);
    setIssue(updated);
    toast.success('Your upvote / confirmation was recorded.');
  };

  const handleCitizenVerify = async (action) => {
    if (action === 'accept') {
      toast.success('Thank you! You verified the resolution as satisfactory.');
    } else {
      toast.error('Feedback recorded. Sent for departmental reinvestigation.');
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-500 font-bold">Loading grievance ticket #{id}...</p>
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div className="text-center py-16 space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Grievance Not Found</h2>
        <p className="text-xs text-slate-500">{error || 'Unable to retrieve ticket details.'}</p>
        <Button variant="primary" size="sm" onClick={() => navigate('/citizen/reports')}>
          Back to My Reports
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <Link
          to="/citizen/reports"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Reports</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              toast.success('Ticket link copied to clipboard!');
            }}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
            title="Share ticket link"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Ticket Card */}
      <Card className="p-6 space-y-6">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-sm sm:base font-extrabold text-primary-600 dark:text-primary-400">
              #{issue.id}
            </span>
            <Badge status={issue.status} size="sm" />
            <Badge priority={issue.priority} size="sm" />
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>Reported {formatTimeAgo(issue.reportedAt)}</span>
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {issue.title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
            {issue.description}
          </p>
        </div>

        {/* Photos Grid: Reported vs Resolution Proof */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Citizen Photo Evidence
            </span>
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-video bg-slate-100 dark:bg-slate-800">
              <img
                src={issue.photoUrl}
                alt={issue.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {issue.resolutionProof ? (
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Department Resolution Proof</span>
              </span>
              <div className="rounded-2xl overflow-hidden border border-emerald-500/50 aspect-video bg-slate-100 dark:bg-slate-800">
                <img
                  src={issue.resolutionProof.photoUrl}
                  alt="Resolution proof"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Geotagged Location Details
              </span>
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-primary-600 shrink-0" />
                  <span>{issue.address || 'Address provided on record'}</span>
                </div>
                <div className="text-[11px] text-slate-500 font-mono flex items-center gap-3">
                  <span>Lat: {issue.lat ? Number(issue.lat).toFixed(5) : 'N/A'}</span>
                  <span>Lng: {issue.lng ? Number(issue.lng).toFixed(5) : 'N/A'}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {issue.ward && <span className="mr-2">Ward: {issue.ward}</span>}
                  {issue.mandal && <span>Mandal: {issue.mandal}</span>}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Triage Card */}
        {issue.aiAnalysis && (
          <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/40 border border-primary-200/80 dark:border-primary-800/60 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-bold text-primary-900 dark:text-primary-200">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>FIXORA AI Triage & Verification Report</span>
              </div>
              <span className="self-start sm:self-auto px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-300 font-mono text-[11px]">
                Confidence: {Math.round(issue.aiAnalysis.confidence * 100)}%
              </span>
            </div>
            <p className="text-xs text-primary-800 dark:text-primary-300/90 leading-relaxed">
              {issue.aiAnalysis.riskAssessment || 'Automated classification completed. Assigned SLA priority tier based on citizen footfall and civic hazard severity.'}
            </p>
          </div>
        )}

        {/* Department Info */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Assigned Municipal Authority</span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                {issue.department} ({issue.deptCode})
              </h4>
              <p className="text-[11px] text-slate-500">{issue.ward} • {issue.mandal}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              icon={ThumbsUp}
              onClick={handleConfirm}
              className={`w-full sm:w-auto text-xs font-bold justify-center ${issue.userConfirmed ? 'text-primary-600 border-primary-500' : ''}`}
            >
              <span>{issue.confirmationsCount || 0} Confirmations</span>
            </Button>
          </div>
        </div>

        {/* Resolution Proof Feedback for Citizen */}
        {issue.status === 'RESOLVED' && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs sm:text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Grievance Marked Resolved – Citizen Satisfaction Verification</span>
            </div>
            <p className="text-xs text-emerald-700 dark:text-emerald-300/80 leading-relaxed">
              Municipal engineering crew uploaded completion proof above. Please verify if the problem is fixed to your satisfaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Button
                variant="primary"
                size="sm"
                icon={CheckCircle2}
                onClick={() => handleCitizenVerify('accept')}
                className="w-full sm:w-auto text-xs font-bold justify-center"
              >
                Confirm Resolved Satisfactorily
              </Button>
              <Button
                variant="ghost"
                size="sm"
                icon={RotateCcw}
                onClick={() => handleCitizenVerify('reopen')}
                className="w-full sm:w-auto text-xs font-bold text-rose-600 hover:text-rose-700 justify-center"
              >
                Reopen Ticket (Issue Not Fixed)
              </Button>
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="pt-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Official Resolution Audit Trail
          </h3>
          <Timeline events={issue.timeline || []} />
        </div>
      </Card>
    </div>
  );
}

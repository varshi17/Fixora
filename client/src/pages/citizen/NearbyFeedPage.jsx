import React, { useState, useEffect } from 'react';
import { issueApi } from '../../api/issueApi';
import { IssueCard } from '../../components/issues/IssueCard';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Radio, MapPin, Sliders, ThumbsUp, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

export function NearbyFeedPage() {
  const [issues, setIssues] = useState([]);
  const [radiusKm, setRadiusKm] = useState('2');
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);

  const loadFeed = async () => {
    setLoading(true);
    try {
      const data = await issueApi.getNearbyIssues({ radius: radiusKm });
      setIssues(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, [radiusKm]);

  const handleConfirm = async (id) => {
    const updated = await issueApi.confirmIssue(id);
    setIssues((prev) => prev.map((i) => (i.id === id ? updated : i)));
    if (selectedIssue?.id === id) setSelectedIssue(updated);
    toast.success('Your confirmation was recorded. Municipal priority adjusted!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse" />
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Nearby Community Feed
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time civic alerts in your immediate neighbourhood. Tap "Me too" to confirm.
          </p>
        </div>

        {/* Radius filter pills */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-start sm:self-auto overflow-x-auto max-w-full">
          <span className="text-[11px] font-bold text-slate-500 px-2 flex items-center gap-1 shrink-0">
            <Radio className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
            <span>Radius:</span>
          </span>
          {['1', '2', '5', '10'].map((r) => (
            <button
              key={r}
              onClick={() => setRadiusKm(r)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition shrink-0 ${
                radiusKm === r
                  ? 'bg-white dark:bg-[#111827] text-primary-600 dark:text-primary-400 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {r} km
            </button>
          ))}
        </div>
      </div>

      {/* Info Callout */}
      <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/40 border border-primary-200/80 dark:border-primary-800/60 flex items-start gap-3">
        <div className="p-2 rounded-xl bg-primary-600 text-white shrink-0 mt-0.5">
          <ThumbsUp className="w-4 h-4" />
        </div>
        <div className="text-xs space-y-1">
          <h4 className="font-bold text-primary-900 dark:text-primary-200">
            Citizen Consensus & Upvoting
          </h4>
          <p className="text-primary-800/80 dark:text-primary-300/80 leading-relaxed">
            When multiple citizens confirm a civic hazard (e.g. pothole or overflowing waste bin), FIXORA's AI algorithm escalates its priority tier automatically, triggering faster crew deployment from the municipal corporation.
          </p>
        </div>
      </div>

      {/* Feed Stream */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {issues.map((issue) => (
          <IssueCard
            key={issue.id}
            issue={issue}
            onClick={(iss) => setSelectedIssue(iss)}
            onConfirm={handleConfirm}
          />
        ))}
      </div>

      {/* Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { formatTimeAgo } from '../../utils/formatters';
import { AlertTriangle, ThumbsUp, MapPin } from 'lucide-react';

export function SimilarIssuesCard({ similarIssues = [], onConfirmExisting, onIgnoreAndProceed }) {
  if (!similarIssues || similarIssues.length === 0) return null;

  return (
    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/60 space-y-3">
      <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <h4 className="text-sm font-bold">Similar Civic Issue Already Reported Nearby</h4>
      </div>

      <p className="text-xs text-amber-700 dark:text-amber-300/80 leading-relaxed">
        Our AI duplicate detection found an active report matching this location & category.
        To avoid duplicate department dispatches and speed up resolution, you can confirm this report!
      </p>

      <div className="space-y-2 mt-2">
        {similarIssues.map((issue) => (
          <div
            key={issue.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white dark:bg-slate-900 rounded-xl border border-amber-200/80 dark:border-slate-800 shadow-sm"
          >
            <div className="flex items-start gap-3 min-w-0">
              <img
                src={issue.photoUrl}
                alt={issue.title}
                className="w-14 h-14 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-700"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400">
                    {issue.id}
                  </span>
                  <Badge status={issue.status} size="xs" />
                </div>
                <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate mt-0.5">
                  {issue.title}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{issue.address}</span>
                  <span>•</span>
                  <span>{formatTimeAgo(issue.reportedAt)}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                size="sm"
                variant="accent"
                icon={ThumbsUp}
                onClick={() => onConfirmExisting(issue)}
                className="text-xs py-1.5"
              >
                Confirm this issue ({issue.confirmationsCount || 0})
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onIgnoreAndProceed}
          className="text-xs text-amber-800 dark:text-amber-300 underline font-medium hover:text-amber-900"
        >
          No, this is a different issue, proceed with new report &rarr;
        </button>
      </div>
    </div>
  );
}

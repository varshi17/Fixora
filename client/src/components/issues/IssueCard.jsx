import React from 'react';
import { Badge } from '../ui/Badge';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import { formatTimeAgo } from '../../utils/formatters';
import { MapPin, ThumbsUp, Sparkles, Building2 } from 'lucide-react';

export function IssueCard({ issue, onClick, onConfirm, layout = 'grid' }) {
  const cat = ISSUE_CATEGORIES.find((c) => c.id === issue.category) || {
    label: issue.category,
    color: 'slate'
  };

  const handleConfirmClick = (e) => {
    e.stopPropagation();
    if (onConfirm) onConfirm(issue.id);
  };

  if (layout === 'list') {
    return (
      <div
        onClick={() => onClick && onClick(issue)}
        className="group p-4 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
            <img
              src={issue.photoUrl}
              alt={issue.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {issue.aiAnalysis?.priorityTier === 'CRITICAL' && (
              <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-red-600 text-[9px] font-bold text-white rounded shadow">
                P0
              </span>
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400">
                #{issue.id}
              </span>
              <Badge status={issue.status} size="xs" />
              <Badge priority={issue.priority} size="xs" />
            </div>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {issue.title}
            </h3>

            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
              <span className="flex items-center gap-1 truncate max-w-xs">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{issue.ward || issue.address}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{issue.deptCode || issue.department}</span>
              </span>
              <span>•</span>
              <span>{formatTimeAgo(issue.reportedAt)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <button
            onClick={handleConfirmClick}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              issue.userConfirmed
                ? 'bg-primary-50 border-primary-300 text-primary-700 dark:bg-primary-950/50 dark:border-primary-700 dark:text-primary-300'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${issue.userConfirmed ? 'fill-primary-600 dark:fill-primary-400 text-primary-600' : 'text-slate-500'}`} />
            <span>{issue.confirmationsCount || 0}</span>
          </button>
        </div>
      </div>
    );
  }

  // Grid layout (default)
  return (
    <div
      onClick={() => onClick && onClick(issue)}
      className="group bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer flex flex-col"
    >
      {/* Image header */}
      <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={issue.photoUrl}
          alt={issue.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <Badge status={issue.status} size="xs" />
          <Badge priority={issue.priority} size="xs" />
        </div>

        {issue.aiAnalysis?.confidence && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md text-sky-300 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-white/10">
            <Sparkles className="w-3 h-3 text-sky-400" />
            <span>AI {(issue.aiAnalysis.confidence * 100).toFixed(0)}%</span>
          </div>
        )}

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="font-mono font-bold text-sky-300">#{issue.id}</span>
          <span className="opacity-90">{formatTimeAgo(issue.reportedAt)}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            {cat.label}
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {issue.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span className="line-clamp-1">{issue.address}</span>
          </p>
        </div>

        {/* Footer info & confirm button */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-[140px]">
            {issue.deptCode || 'Municipal Dept'}
          </div>

          <button
            onClick={handleConfirmClick}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
              issue.userConfirmed
                ? 'bg-primary-50 border-primary-300 text-primary-700 dark:bg-primary-950/60 dark:border-primary-700 dark:text-primary-300'
                : 'bg-[#EFF6FF] hover:bg-blue-100 border-[#E2E8F0] text-[#0F172A] dark:bg-[#1E293B] dark:border-[#334155] dark:text-[#F8FAFC]'
            }`}
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${issue.userConfirmed ? 'fill-primary-600 dark:fill-primary-400 text-primary-600' : 'text-slate-500'}`} />
            <span>{issue.confirmationsCount || 0}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export function Skeleton({ className = '', variant = 'rect' }) {
  const variantClasses = {
    rect: 'rounded-xl',
    circle: 'rounded-full',
    text: 'rounded h-4 w-full'
  };

  return (
    <div
      className={`animate-pulse bg-slate-200 dark:bg-slate-800 ${variantClasses[variant] || ''} ${className}`}
    />
  );
}

export function IssueCardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex gap-4">
        <Skeleton className="w-24 h-24 rounded-xl shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="w-24 h-5" />
          <Skeleton className="w-full h-6" />
          <Skeleton className="w-3/4 h-4" />
        </div>
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800">
        <Skeleton className="w-32 h-4" />
        <Skeleton className="w-20 h-8 rounded-lg" />
      </div>
    </div>
  );
}

import React from 'react';
import { ISSUE_STATUSES, PRIORITY_TIERS } from '../../utils/constants';

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  status,
  priority,
  dot = false,
  ...props
}) {
  let badgeStyles = 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200';
  let dotColor = 'bg-slate-400';
  let label = children;

  if (status && ISSUE_STATUSES[status]) {
    badgeStyles = ISSUE_STATUSES[status].color;
    dotColor = ISSUE_STATUSES[status].dotColor;
    if (!children) label = ISSUE_STATUSES[status].label;
  } else if (status) {
    badgeStyles = 'bg-primary-50 text-primary-800 border border-primary-200 dark:bg-primary-950/60 dark:text-primary-300';
    dotColor = 'bg-primary-500';
    if (!children) label = status.replace('_', ' ');
  } else if (priority && PRIORITY_TIERS[priority]) {
    badgeStyles = PRIORITY_TIERS[priority].badgeClass;
    if (!children) label = PRIORITY_TIERS[priority].label;
  } else {
    const variants = {
      default: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
      primary: 'bg-primary-50 text-primary-800 border border-primary-300 dark:bg-primary-950/60 dark:text-primary-300 dark:border-primary-700',
      accent: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
      success: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300',
      danger: 'bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-300',
      info: 'bg-blue-100 text-blue-900 dark:bg-blue-950/60 dark:text-blue-300',
    };
    badgeStyles = variants[variant] || variants.default;
  }

  const sizes = {
    xs: 'text-xs px-2.5 py-1',
    sm: 'text-xs font-bold px-3 py-1.5',
    md: 'text-sm font-bold px-3.5 py-2'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold rounded-full ${sizes[size]} ${badgeStyles} ${className}`}
      {...props}
    >
      {dot && <span className={`w-2 h-2 rounded-full ${dotColor}`} />}
      {label}
    </span>
  );
}

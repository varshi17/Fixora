import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../ui/Badge';
import {
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  Calendar,
  Building2,
  Tag,
  ArrowRight,
  LayoutDashboard,
  FileText,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

export function SubmissionSuccess({ ticket, onResetWizard }) {
  const [copied, setCopied] = useState(false);

  if (!ticket) return null;

  const copyId = () => {
    navigator.clipboard.writeText(ticket.id);
    setCopied(true);
    toast.success('Complaint ID copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Date(ticket.reportedAt || Date.now()).toLocaleString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 py-4 animate-in fade-in zoom-in-95 duration-300">
      {/* 1. Header with Success Icon */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center shadow-soft">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 stroke-[2.2]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
          Your Complaint Has Been Submitted!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          Your grievance has been officially registered with the Grama Panchayat and auto-dispatched to the responsible civic engineering division.
        </p>
      </div>

      {/* 2. Official Complaint Ticket Card */}
      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-card space-y-4 sm:space-y-5">
        {/* Ticket ID Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200/80 dark:border-slate-800">
          <div className="min-w-0">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Official Grievance Tracking ID
            </span>
            <span className="font-mono text-base sm:text-xl font-black text-primary-600 dark:text-primary-400 tracking-tight break-all">
              {ticket.id}
            </span>
          </div>

          <button
            type="button"
            onClick={copyId}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-primary-600 shadow-xs transition self-start sm:self-center shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy ID'}</span>
          </button>
        </div>

        {/* Structured Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {/* Category */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Tag className="w-3 h-3 text-primary-500" />
              <span>Issue Category</span>
            </span>
            <p className="font-bold text-slate-800 dark:text-slate-100">
              {ticket.category}
              {ticket.subcategory && (
                <span className="font-normal text-slate-500 dark:text-slate-400 block truncate">
                  {ticket.subcategory}
                </span>
              )}
            </p>
          </div>

          {/* Initial Status */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Initial Status
            </span>
            <div>
              <Badge status={ticket.status || 'PENDING'} />
            </div>
          </div>

          {/* Submission Date */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-primary-500" />
              <span>Registered On</span>
            </span>
            <p className="font-medium text-slate-700 dark:text-slate-300">
              {formattedDate}
            </p>
          </div>

          {/* Department */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Building2 className="w-3 h-3 text-primary-500" />
              <span>Assigned Department</span>
            </span>
            <p className="font-bold text-slate-800 dark:text-slate-200">
              {ticket.department || 'Municipal Works Department'}
            </p>
          </div>

          {/* Submitted Location */}
          <div className="sm:col-span-2 space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary-500" />
              <span>Incident Location</span>
            </span>
            <p className="font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              {ticket.address}
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              {ticket.ward}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <Link
          to="/citizen/reports"
          className="w-full sm:flex-1 h-12 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition"
        >
          <FileText className="w-4 h-4" />
          <span>Track Your Complaints</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          to="/citizen/dashboard"
          className="w-full sm:flex-1 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </Link>
      </div>

      {/* File another report button */}
      <div className="text-center pt-1">
        <button
          type="button"
          onClick={onResetWizard}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Submit Another Civic Issue</span>
        </button>
      </div>
    </div>
  );
}

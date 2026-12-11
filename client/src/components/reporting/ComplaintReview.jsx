import React from 'react';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import {
  Tag,
  MapPin,
  Image as ImageIcon,
  User,
  Building2,
  ShieldCheck,
  Edit2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink
} from 'lucide-react';

export function ComplaintReview({
  category,
  subcategory,
  customOtherText,
  description,
  photos = [],
  address,
  panchayat,
  ward,
  lat,
  lng,
  user,
  confirmedCheck,
  onToggleConfirm,
  onJumpToStep
}) {
  const categoryObj = ISSUE_CATEGORIES.find((c) => c.id === category) || ISSUE_CATEGORIES[0];

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
          Review Your Complaint
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Check all details carefully before submitting. Once filed, your complaint will be auto-routed to the Panchayat maintenance division.
        </p>
      </div>

      {/* 1. Issue & Category Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Issue Category & Description
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onJumpToStep(1)}
            className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Category</span>
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-xl text-xs font-bold bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
              {categoryObj.label}
            </span>
            {subcategory && (
              <span className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {subcategory}
              </span>
            )}
            {customOtherText && (
              <span className="px-3 py-1 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 italic">
                "{customOtherText}"
              </span>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200/80 dark:border-slate-800">
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Photo Evidence Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-primary-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Uploaded Photographic Evidence ({photos.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onJumpToStep(3)}
            className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Photos</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {photos.map((url, idx) => (
            <div
              key={idx}
              className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-video bg-slate-900 shadow-xs"
            >
              <img
                src={url}
                alt={`Evidence #${idx + 1}`}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-md text-[10px] font-bold text-white">
                {idx === 0 ? 'Primary' : `#${idx + 1}`}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Location & Department Routing Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Location & Jurisdiction
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onJumpToStep(2)}
            className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Location</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500">
              Problem Address
            </span>
            <p className="font-semibold text-slate-900 dark:text-white leading-relaxed">
              {address}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500">
              Local Panchayat & Ward
            </span>
            <p className="font-semibold text-slate-900 dark:text-white">
              {panchayat || 'Baddowal Grama Panchayat'} • {ward || 'Ward 12'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500">
              GIS Coordinates
            </span>
            <p className="font-mono font-medium text-slate-700 dark:text-slate-300">
              {lat?.toFixed(5)}° N, {lng?.toFixed(5)}° E
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500">
              Auto-Assigned Department
            </span>
            <div className="flex items-center gap-1.5 font-bold text-primary-600 dark:text-primary-400">
              <Building2 className="w-4 h-4" />
              <span>{categoryObj.department} ({categoryObj.deptCode})</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Authenticated Citizen Profile Summary */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Reporting Citizen
            </span>
            <p className="font-bold text-slate-900 dark:text-white truncate">
              {user?.name || 'Citizen Reporter'} ({user?.email || 'citizen@gmail.com'})
            </p>
          </div>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
          Verified Citizen
        </span>
      </div>

      {/* 5. Mandatory Confirmation Checkbox */}
      <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800/80">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={confirmedCheck}
            onChange={(e) => onToggleConfirm(e.target.checked)}
            className="w-5 h-5 rounded-md text-primary-600 border-slate-300 dark:border-slate-700 focus:ring-primary-500 accent-primary-600 mt-0.5 shrink-0 cursor-pointer"
          />
          <div className="space-y-0.5 text-xs text-slate-800 dark:text-slate-200">
            <span className="font-bold block">
              I confirm that the information provided is accurate to the best of my knowledge. <span className="text-rose-500">*</span>
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Filing accurate civic hazards ensures faster dispatch of emergency repairs and public safety compliance.
            </p>
          </div>
        </label>
      </div>
    </div>
  );
}

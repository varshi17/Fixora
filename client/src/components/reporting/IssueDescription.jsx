import React from 'react';
import { VoiceInput } from '../issues/VoiceInput';
import {
  FileText,
  AlertCircle,
  CheckCircle2,
  Mic,
  Landmark,
  Compass,
  Sparkles
} from 'lucide-react';

export function IssueDescription({
  description,
  onChangeDescription,
  additionalLandmark,
  onChangeLandmark,
  additionalInstructions,
  onChangeInstructions
}) {
  const charCount = description ? description.length : 0;
  const isTooShort = charCount > 0 && charCount < 20;
  const isValidLength = charCount >= 20 && charCount <= 500;

  const handleVoiceTranscript = (text) => {
    if (!text) return;
    const separator = description && !description.endsWith(' ') ? ' ' : '';
    onChangeDescription((description || '') + separator + text);
  };

  return (
    <div className="space-y-5">
      {/* 1. Main Mandatory Description Field */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-primary-600" />
            <span>Problem Description</span>
            <span className="text-rose-500 font-bold">*</span>
          </label>
        </div>

        <div className="relative">
          <textarea
            value={description}
            onChange={(e) => onChangeDescription(e.target.value.slice(0, 500))}
            rows={4}
            placeholder="Describe the problem, when you noticed it, and how it affects the community..."
            className={`w-full p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition leading-relaxed ${
              isTooShort
                ? 'border-amber-400 focus:ring-2 focus:ring-amber-500/30'
                : isValidLength
                ? 'border-emerald-400 focus:ring-2 focus:ring-emerald-500/30'
                : 'border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary-500/30'
            }`}
          />
        </div>

        {/* Character Counter & Validation Warning */}
        <div className="flex items-center justify-between text-[11px] sm:text-xs px-1">
          {charCount === 0 ? (
            <span className="text-slate-400 dark:text-slate-500">
              Min 20 characters required.
            </span>
          ) : isTooShort ? (
            <span className="text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Need {20 - charCount} more characters</span>
            </span>
          ) : (
            <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Length requirements met</span>
            </span>
          )}

          <span
            className={`font-mono font-bold ${
              charCount > 480
                ? 'text-rose-500'
                : isValidLength
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {charCount} / 500
          </span>
        </div>

        {/* Multilingual Voice Dictation Helper */}
        <div className="pt-2">
          <VoiceInput onTranscriptResult={handleVoiceTranscript} />
        </div>
      </div>

      {/* 2. Optional Fields Accordion / Group */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Additional Information (Optional)
        </h4>

        {/* Additional Landmark */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5 text-slate-400" />
            <span>Specific Landmark or Reference</span>
          </label>
          <input
            type="text"
            value={additionalLandmark || ''}
            onChange={(e) => onChangeLandmark && onChangeLandmark(e.target.value)}
            placeholder="e.g. Near transformer pole #14, opposite community hall gate"
            maxLength={120}
            className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#080D1A] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>

        {/* Additional Instructions / Access Notes */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-slate-400" />
            <span>Field Worker Access Instructions</span>
          </label>
          <input
            type="text"
            value={additionalInstructions || ''}
            onChange={(e) => onChangeInstructions && onChangeInstructions(e.target.value)}
            placeholder="e.g. Approach through side street from main road; dog in neighborhood"
            maxLength={150}
            className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#080D1A] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
      </div>
    </div>
  );
}

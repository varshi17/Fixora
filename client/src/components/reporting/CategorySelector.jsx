import React from 'react';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import {
  AlertTriangle,
  Trash2,
  Lightbulb,
  Waves,
  Droplets,
  CloudRain,
  Sparkles,
  Building2,
  Trees,
  HelpCircle,
  CheckCircle2,
  Check,
  Tag,
  Edit3
} from 'lucide-react';

const ICON_MAP = {
  AlertTriangle,
  Trash2,
  Lightbulb,
  LightbulbOff: Lightbulb,
  Waves,
  Droplets,
  CloudRain,
  Sparkles,
  Building2,
  Trees,
  HelpCircle
};

export function CategorySelector({
  selectedCategory,
  onSelectCategory,
  selectedSubcategory,
  onSelectSubcategory,
  customOtherText,
  onChangeCustomOtherText
}) {
  const currentCategoryObj = ISSUE_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
          What problem would you like to report?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Select the category that best describes the civic issue. Only one primary category can be selected.
        </p>
      </div>

      {/* 10 Category Cards Grid (2 columns on mobile, 2 or 3 columns on desktop) */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
        {ISSUE_CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.icon] || HelpCircle;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                // Pre-select first subcategory when changing category
                if (cat.subcategories && cat.subcategories.length > 0) {
                  onSelectSubcategory(cat.subcategories[0]);
                }
              }}
              className={`relative flex flex-col items-start p-3 sm:p-5 rounded-2xl border-2 text-left transition-all duration-200 select-none group min-h-[96px] sm:min-h-[130px] ${
                isSelected
                  ? 'border-primary-600 bg-primary-50/70 dark:bg-primary-950/40 shadow-sm ring-2 ring-primary-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs'
              }`}
            >
              {/* Selected Checkmark Badge */}
              {isSelected && (
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-xs">
                  <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                </div>
              )}

              {/* Icon Container */}
              <div
                className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shrink-0 ${
                  isSelected
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>

              {/* Label & Description */}
              <div className="mt-2 sm:mt-3 min-w-0 w-full pr-1">
                <h3
                  className={`text-[12px] sm:text-sm font-bold line-clamp-2 break-words leading-tight ${
                    isSelected
                      ? 'text-primary-900 dark:text-primary-100'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {cat.label}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-normal hidden sm:block">
                  {cat.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subcategory Selection (Mandatory for Selected Category) */}
      {currentCategoryObj && currentCategoryObj.subcategories && (
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span>Select Subcategory for {currentCategoryObj.label}</span>
              <span className="text-rose-500 font-bold">*</span>
            </label>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Responsible: <strong>{currentCategoryObj.deptCode}</strong>
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentCategoryObj.subcategories.map((subcat) => {
              const isSubSelected = selectedSubcategory === subcat;
              return (
                <button
                  key={subcat}
                  type="button"
                  onClick={() => onSelectSubcategory(subcat)}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold transition-all border ${
                    isSubSelected
                      ? 'bg-primary-600 text-white border-primary-600 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {subcat}
                </button>
              );
            })}
          </div>

          {/* If Category is "Other", require custom problem description */}
          {selectedCategory === 'Other' && (
            <div className="pt-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <Edit3 className="w-3.5 h-3.5 text-primary-600" />
                <span>Specify Custom Issue Title / Problem Type: <span className="text-rose-500">*</span></span>
              </label>
              <input
                type="text"
                value={customOtherText || ''}
                onChange={(e) => onChangeCustomOtherText(e.target.value)}
                placeholder="e.g. Broken park boundary railing near community center..."
                maxLength={100}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition font-medium"
              />
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                Please provide a short title for this unlisted civic problem.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

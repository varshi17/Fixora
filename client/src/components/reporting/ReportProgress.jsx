import React from 'react';
import { Check } from 'lucide-react';

export function ReportProgress({ steps, currentStep, onStepClick }) {
  const totalSteps = steps.length;
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full mb-6 sm:mb-8">
      {/* 1. Mobile Compact Progress Indicator (< 640px) */}
      <div className="sm:hidden space-y-2 bg-white dark:bg-[#111827] p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between text-xs font-bold">
          <div className="flex items-center gap-1.5 text-primary-600 dark:text-primary-400">
            <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-950 flex items-center justify-center text-[11px] font-black">
              {currentStep}
            </span>
            <span>{steps[currentStep - 1]?.title || `Step ${currentStep}`}</span>
          </div>
          <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
            {progressPercent}% Complete
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-600 rounded-full transition-all duration-300 ease-out shadow-xs"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Quick Step Indicators */}
        <div className="grid grid-cols-4 gap-1 pt-1 text-center">
          {steps.map((step, idx) => {
            const stepNum = idx + 1;
            const isCompleted = stepNum < currentStep;
            const isCurrent = stepNum === currentStep;

            return (
              <button
                key={step.id || idx}
                type="button"
                disabled={!isCompleted}
                onClick={() => onStepClick && isCompleted && onStepClick(stepNum)}
                className={`text-[10px] sm:text-[11px] py-0.5 rounded transition-colors truncate ${
                  isCurrent
                    ? 'text-primary-600 dark:text-primary-400 font-bold'
                    : isCompleted
                    ? 'text-slate-700 dark:text-slate-300 font-semibold'
                    : 'text-slate-400 dark:text-slate-600'
                }`}
              >
                {step.shortTitle || step.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Desktop Horizontal Stepper (>= 640px) */}
      <div className="hidden sm:block bg-white dark:bg-[#111827] px-6 py-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {steps.map((step, idx) => {
            const stepNumber = idx + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;

            return (
              <React.Fragment key={step.id || idx}>
                <div
                  className={`flex flex-col items-center group transition-all select-none ${
                    isCompleted ? 'cursor-pointer' : 'cursor-default'
                  }`}
                  onClick={() => onStepClick && isCompleted && onStepClick(stepNumber)}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                      isCompleted
                        ? 'bg-primary-600 text-white shadow-sm ring-4 ring-primary-50 dark:ring-primary-950/60 group-hover:scale-105'
                        : isCurrent
                        ? 'bg-primary-600 text-white shadow-glow ring-4 ring-primary-100 dark:ring-primary-900/50 scale-105'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : stepNumber}
                  </div>
                  <span
                    className={`mt-2 text-xs text-center transition-colors ${
                      isCurrent
                        ? 'text-primary-600 dark:text-primary-400 font-bold'
                        : isCompleted
                        ? 'text-slate-700 dark:text-slate-300 font-semibold group-hover:text-primary-600'
                        : 'text-slate-400 dark:text-slate-500 font-medium'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>

                {idx < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-3 sm:mx-5 transition-colors duration-300 rounded-full ${
                      stepNumber < currentStep
                        ? 'bg-primary-600 dark:bg-primary-500'
                        : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Desktop Progress Bar Percentage Pill */}
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium">
            Step {currentStep} of {totalSteps}: <strong>{steps[currentStep - 1]?.title}</strong>
          </span>
          <span className="font-mono text-primary-600 dark:text-primary-400 font-bold">
            {progressPercent}% Complete
          </span>
        </div>
      </div>
    </div>
  );
}

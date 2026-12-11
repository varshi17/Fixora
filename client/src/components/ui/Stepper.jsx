import React from 'react';
import { Check } from 'lucide-react';

export function Stepper({ steps, currentStep, onStepClick }) {
  return (
    <div className="w-full py-4">
      <div className="flex items-center justify-between max-w-2xl mx-auto px-2">
        {steps.map((step, idx) => {
          const stepNumber = idx + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <React.Fragment key={step.id || idx}>
              <div
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => onStepClick && isCompleted && onStepClick(stepNumber)}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    isCompleted
                      ? 'bg-primary-600 text-white shadow-sm ring-4 ring-primary-50 dark:ring-primary-950/60'
                      : isCurrent
                      ? 'bg-primary-600 text-white shadow-glow ring-4 ring-primary-100 dark:ring-primary-900/50'
                      : 'bg-slate-100 dark:bg-[#1E293B] text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : stepNumber}
                </div>
                <span
                  className={`mt-2 text-xs font-medium text-center hidden sm:block ${
                    isCurrent
                      ? 'text-primary-700 dark:text-primary-300 font-bold'
                      : isCompleted
                      ? 'text-slate-700 dark:text-slate-300'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {step.title}
                </span>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 sm:mx-4 transition-colors duration-300 ${
                    stepNumber < currentStep
                      ? 'bg-primary-600 dark:bg-primary-500'
                      : 'bg-[#E2E8F0] dark:bg-[#334155]'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

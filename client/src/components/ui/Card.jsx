import React from 'react';

export function Card({
  children,
  className = '',
  glass = false,
  hoverable = false,
  ...props
}) {
  const glassClasses = glass
    ? 'bg-white/80 dark:bg-[#111827]/80 backdrop-blur-md border border-white/20 dark:border-[#334155]/60'
    : 'bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-card';

  const hoverClasses = hoverable
    ? 'transition-all duration-200 hover:shadow-soft-lg hover:-translate-y-0.5'
    : '';

  return (
    <div
      className={`rounded-2xl p-5 ${glassClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

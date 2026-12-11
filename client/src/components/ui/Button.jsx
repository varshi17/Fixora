import React from 'react';
import { Loader2 } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md focus:ring-blue-500',
    secondary: 'bg-slate-100 hover:bg-[#EFF6FF] text-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:bg-slate-700 dark:text-[#F8FAFC] focus:ring-blue-500',
    accent: 'bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm focus:ring-blue-400',
    outline: 'border-2 border-[#E2E8F0] hover:bg-[#EFF6FF] text-[#0F172A] bg-white dark:bg-[#111827] dark:border-[#334155] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B] focus:ring-blue-500',
    ghost: 'hover:bg-[#EFF6FF] text-[#0F172A] dark:hover:bg-[#1E293B] dark:text-[#F8FAFC] focus:ring-slate-400',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm focus:ring-red-500 dark:bg-red-700 dark:hover:bg-red-600'
  };

  const sizes = {
    sm: 'text-sm px-3.5 py-2 gap-2',
    md: 'text-base px-5 py-2.5 gap-2.5 min-h-[44px]',
    lg: 'text-lg px-6 py-3.5 gap-3 min-h-[48px]'
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-5 h-5 shrink-0" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-5 h-5 shrink-0" />}
        </>
      )}
    </button>
  );
}

import React from 'react';
import { Loader2 } from 'lucide-react';

export function AuthButton({
  children,
  type = 'submit',
  loading = false,
  disabled = false,
  onClick,
  className = '',
  variant = 'primary', // 'primary' | 'secondary'
  icon: Icon
}) {
  const baseClasses =
    'w-full min-h-[48px] py-3 px-5 rounded-xl text-sm font-bold transition-all duration-150 flex items-center justify-center gap-2 shadow-xs active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100';

  const variantClasses =
    variant === 'primary'
      ? 'bg-primary-600 hover:bg-primary-700 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50'
      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700';

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>Authenticating...</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4 shrink-0" />}
          <span>{children}</span>
        </>
      )}
    </button>
  );
}

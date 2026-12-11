import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage = 1, totalPages = 1, onPageChange, totalItems, pageSize }) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
      <div>
        {totalItems !== undefined && (
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{Math.min(totalItems, (currentPage - 1) * (pageSize || 10) + 1)}</strong> to{' '}
            <strong className="text-slate-900 dark:text-white">{Math.min(totalItems, currentPage * (pageSize || 10))}</strong> of{' '}
            <strong className="text-slate-900 dark:text-white">{totalItems}</strong> entries
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="p-1.5 sm:p-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] hover:bg-slate-100 dark:hover:bg-[#1E293B] disabled:opacity-40 disabled:cursor-not-allowed transition"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {getPageNumbers().map((pg, idx) =>
          pg === '...' ? (
            <span key={`dots-${idx}`} className="px-1.5 py-1 text-slate-400 text-xs">...</span>
          ) : (
            <button
              key={pg}
              onClick={() => onPageChange(pg)}
              className={`min-w-[32px] sm:min-w-[36px] h-8 sm:h-9 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
                currentPage === pg
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'hover:bg-slate-100 dark:hover:bg-[#1E293B] text-slate-700 dark:text-slate-300'
              }`}
            >
              {pg}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="p-1.5 sm:p-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] hover:bg-slate-100 dark:hover:bg-[#1E293B] disabled:opacity-40 disabled:cursor-not-allowed transition"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
}

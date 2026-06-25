'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils';

export default function Pagination({ page, totalPages, total, limit, onPageChange }) {
  if (totalPages <= 1) return null;

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pages = [];
  const delta = 2;
  for (let i = Math.max(1, page - delta); i <= Math.min(totalPages, page + delta); i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-between px-1 py-3">
      <p className="text-sm text-slate-400">
        Showing <span className="text-slate-200 font-medium">{start}</span>–
        <span className="text-slate-200 font-medium">{end}</span> of{' '}
        <span className="text-slate-200 font-medium">{total}</span>
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            page === 1
              ? 'text-slate-600 cursor-not-allowed'
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          )}
        >
          <ChevronLeft size={16} />
        </button>

        {pages[0] > 1 && (
          <>
            <PageBtn n={1} current={page} onClick={onPageChange} />
            {pages[0] > 2 && <span className="px-1 text-slate-600 text-sm">…</span>}
          </>
        )}

        {pages.map((n) => (
          <PageBtn key={n} n={n} current={page} onClick={onPageChange} />
        ))}

        {pages[pages.length - 1] < totalPages && (
          <>
            {pages[pages.length - 1] < totalPages - 1 && (
              <span className="px-1 text-slate-600 text-sm">…</span>
            )}
            <PageBtn n={totalPages} current={page} onClick={onPageChange} />
          </>
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            page === totalPages
              ? 'text-slate-600 cursor-not-allowed'
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          )}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

function PageBtn({ n, current, onClick }) {
  return (
    <button
      onClick={() => onClick(n)}
      className={cn(
        'min-w-[32px] h-8 px-2 rounded-lg text-sm font-medium transition-colors',
        n === current
          ? 'bg-primary-600 text-white'
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      )}
    >
      {n}
    </button>
  );
}

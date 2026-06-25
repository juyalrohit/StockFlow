import { cn } from '@/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Skeleton } from './Skeleton';

export default function StatCard({ title, value, icon: Icon, change, changeLabel, accent = 'primary', isLoading }) {
  const accents = {
    primary: { icon: 'bg-primary-500/15 text-primary-400', border: 'border-primary-500/10' },
    green: { icon: 'bg-green-500/15 text-green-400', border: 'border-green-500/10' },
    yellow: { icon: 'bg-yellow-500/15 text-yellow-400', border: 'border-yellow-500/10' },
    red: { icon: 'bg-red-500/15 text-red-400', border: 'border-red-500/10' },
    blue: { icon: 'bg-blue-500/15 text-blue-400', border: 'border-blue-500/10' },
    purple: { icon: 'bg-purple-500/15 text-purple-400', border: 'border-purple-500/10' },
  };

  const colors = accents[accent] || accents.primary;

  if (isLoading) {
    return (
      <div className={cn('card p-5 border', colors.border)}>
        <div className="flex items-center justify-between mb-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-9 rounded-xl" />
        </div>
        <Skeleton className="h-8 w-20 mb-2" />
        <Skeleton className="h-3 w-28" />
      </div>
    );
  }

  return (
    <div className={cn('card p-5 border', colors.border)}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        {Icon && (
          <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', colors.icon)}>
            <Icon size={18} />
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-100 tabular-nums">{value ?? '—'}</p>
      {(change !== undefined || changeLabel) && (
        <div className="flex items-center gap-1 mt-2">
          {change !== undefined && (
            <span className={cn('flex items-center gap-0.5 text-xs font-medium',
              change >= 0 ? 'text-green-400' : 'text-red-400')}>
              {change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {Math.abs(change)}%
            </span>
          )}
          {changeLabel && <span className="text-xs text-slate-500">{changeLabel}</span>}
        </div>
      )}
    </div>
  );
}

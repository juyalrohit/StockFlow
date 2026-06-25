import { ArrowDownToLine, ShoppingCart, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, formatRelativeTime } from '@/utils';
import { STOCK_MOVEMENT_CONFIG } from '@/constants';

const ICONS = { ArrowDownToLine, ShoppingCart, RotateCcw, SlidersHorizontal };

const MOCK = [
  { id: '1', movement_type: 'STOCK_IN', quantity: 100, notes: 'Initial stock', created_at: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: '2', movement_type: 'ORDER_PLACED', quantity: -5, notes: 'Order ORD-001', created_at: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: '3', movement_type: 'ADJUSTMENT', quantity: -2, notes: 'Damaged goods', created_at: new Date(Date.now() - 86400000).toISOString() },
];

export default function StockTimeline({ movements, isLoading }) {
  const data = movements?.length ? movements : MOCK;

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-3">
            <Skeleton className="w-8 h-8 rounded-lg flex-shrink-0" />
            <div className="flex-1 space-y-1.5 pt-1">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
            <Skeleton className="h-4 w-10" />
          </div>
        ))}
      </div>
    );
  }

  if (!data.length) {
    return <p className="text-sm text-slate-500 text-center py-6">No stock movements recorded.</p>;
  }

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-800" />
      <div className="space-y-5">
        {data.map((mv) => {
          const cfg = STOCK_MOVEMENT_CONFIG[mv.movement_type] || {};
          const IconComp = ICONS[cfg.icon] || ArrowDownToLine;
          const isPositive = mv.quantity > 0;
          return (
            <div key={mv.id} className="flex gap-4 relative">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 z-10 ${cfg.bg || 'bg-slate-800'}`}>
                <IconComp size={14} className={cfg.color || 'text-slate-400'} />
              </div>
              <div className="flex-1 min-w-0 pb-5 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-200">{cfg.label || mv.movement_type}</p>
                    {mv.notes && <p className="text-xs text-slate-500 mt-0.5">{mv.notes}</p>}
                    <p className="text-xs text-slate-600 mt-0.5">{formatRelativeTime(mv.created_at)}</p>
                  </div>
                  <span className={`text-sm font-semibold tabular-nums flex-shrink-0 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{mv.quantity}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { ArrowRight, ArrowDownToLine, ShoppingCart, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatRelativeTime } from '@/utils';
import { STOCK_MOVEMENT_CONFIG } from '@/constants';

const MOCK_MOVEMENTS = [
  { id: '1', product_name: 'Wireless Headphones', movement_type: 'STOCK_IN', quantity: 50, created_at: new Date(Date.now() - 1800000).toISOString() },
  { id: '2', product_name: 'USB-C Cable', movement_type: 'ORDER_PLACED', quantity: -5, created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: '3', product_name: 'Laptop Stand', movement_type: 'ADJUSTMENT', quantity: -2, created_at: new Date(Date.now() - 7200000).toISOString() },
  { id: '4', product_name: 'Mechanical Keyboard', movement_type: 'ORDER_CANCELLED', quantity: 3, created_at: new Date(Date.now() - 14400000).toISOString() },
  { id: '5', product_name: 'Monitor Arm', movement_type: 'STOCK_IN', quantity: 20, created_at: new Date(Date.now() - 86400000).toISOString() },
];

const ICONS = { ArrowDownToLine, ShoppingCart, RotateCcw, SlidersHorizontal };

export default function RecentMovements({ movements, isLoading }) {
  const data = movements?.length ? movements : MOCK_MOVEMENTS;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
        <h3 className="section-title">Stock Movements</h3>
        <Link href="/history" className="flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors">
          View all <ArrowRight size={13} />
        </Link>
      </div>
      <div className="divide-y divide-slate-800">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5">
                <Skeleton className="h-8 w-8 rounded-lg flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-36" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-4 w-10" />
              </div>
            ))
          : data.map((mv) => {
              const cfg = STOCK_MOVEMENT_CONFIG[mv.movement_type] || {};
              const IconComp = ICONS[cfg.icon] || ArrowDownToLine;
              const isPositive = mv.quantity > 0;
              return (
                <div key={mv.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg || 'bg-slate-800'}`}>
                    <IconComp size={15} className={cfg.color || 'text-slate-400'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{mv.product_name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{cfg.label} · {formatRelativeTime(mv.created_at)}</p>
                  </div>
                  <span className={`text-sm font-semibold tabular-nums ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{mv.quantity}
                  </span>
                </div>
              );
            })}
      </div>
    </div>
  );
}

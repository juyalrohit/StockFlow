'use client';
import Link from 'next/link';
import { Eye, ArrowDownToLine, ShoppingCart, RotateCcw, SlidersHorizontal } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { formatDate, formatRelativeTime } from '@/utils';
import { STOCK_MOVEMENT_CONFIG } from '@/constants';

const ICONS = { ArrowDownToLine, ShoppingCart, RotateCcw, SlidersHorizontal };
const VARIANT_MAP = {
  STOCK_IN: 'success', ORDER_PLACED: 'info',
  ORDER_CANCELLED: 'orange', ADJUSTMENT: 'purple',
};

export default function StockHistoryTable({ movements }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-800/50">
          <tr>
            <th className="table-header">Type</th>
            <th className="table-header">Product</th>
            <th className="table-header text-right">Quantity</th>
            <th className="table-header text-right">Before</th>
            <th className="table-header text-right">After</th>
            <th className="table-header">Notes</th>
            <th className="table-header">Date</th>
            <th className="table-header text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((mv) => {
            const cfg = STOCK_MOVEMENT_CONFIG[mv.movement_type] || {};
            const IconComp = ICONS[cfg.icon] || ArrowDownToLine;
            const isPositive = mv.quantity > 0;

            return (
              <tr key={mv.id} className="table-row">
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg || 'bg-slate-800'}`}>
                      <IconComp size={13} className={cfg.color || 'text-slate-400'} />
                    </div>
                    <Badge variant={VARIANT_MAP[mv.movement_type] || 'default'}>
                      {cfg.label || mv.movement_type}
                    </Badge>
                  </div>
                </td>
                <td className="table-cell">
                  <div>
                    <p className="font-medium text-slate-200">{mv.product_name}</p>
                    {mv.sku && <p className="text-xs text-slate-500 font-mono">{mv.sku}</p>}
                  </div>
                </td>
                <td className="table-cell text-right">
                  <span className={`font-semibold tabular-nums ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{mv.quantity}
                  </span>
                </td>
                <td className="table-cell text-right text-slate-400 tabular-nums">{mv.stock_before ?? '—'}</td>
                <td className="table-cell text-right text-slate-300 font-medium tabular-nums">{mv.stock_after ?? '—'}</td>
                <td className="table-cell max-w-[200px]">
                  <p className="text-xs text-slate-500 truncate">{mv.notes || '—'}</p>
                </td>
                <td className="table-cell">
                  <p className="text-xs text-slate-400">{formatDate(mv.created_at)}</p>
                  <p className="text-xs text-slate-600">{formatRelativeTime(mv.created_at)}</p>
                </td>
                <td className="table-cell text-right">
                  <Link
                    href={`/stock/${mv.id}`}
                    className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors inline-flex"
                    title="View"
                  >
                    <Eye size={14} />
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

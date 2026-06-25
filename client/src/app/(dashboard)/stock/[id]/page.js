'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { stockService } from '@/services/stock.service';
import PageHeader from '@/components/ui/PageHeader';
import Badge from '@/components/ui/Badge';
import { SkeletonForm } from '@/components/ui/Skeleton';
import { formatDate, formatRelativeTime } from '@/utils';
import { STOCK_MOVEMENT_CONFIG } from '@/constants';

const VARIANT_MAP = {
  STOCK_IN: 'success',
  ORDER_PLACED: 'info',
  ORDER_CANCELLED: 'orange',
  ADJUSTMENT: 'purple',
};

export default function StockDetailPage() {
  const { id } = useParams();
  const [movement, setMovement] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await stockService.getStockMovement(id);
        setMovement(data);
      } catch {
        // handle error
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id]);

  if (isLoading || !movement) {
    return (
      <div className="space-y-6 max-w-2xl">
        <Link href="/history" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="card p-6"><SkeletonForm fields={5} /></div>
      </div>
    );
  }

  const cfg = STOCK_MOVEMENT_CONFIG[movement.movement_type] || {};
  const isPositive = movement.quantity > 0;

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href="/history" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors">
        <ArrowLeft size={14} /> Back to History
      </Link>

      <PageHeader
        title="Stock Movement"
        description={formatRelativeTime(movement.created_at)}
      />

      <div className="card p-6 space-y-5">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cfg.bg || 'bg-slate-800'}`}>
            <span className={`text-xl font-bold ${cfg.color || 'text-slate-400'}`}>
              {isPositive ? '+' : ''}
            </span>
          </div>
          <div>
            <Badge variant={VARIANT_MAP[movement.movement_type] || 'default'}>
              {cfg.label || movement.movement_type}
            </Badge>
            <p className={`text-3xl font-bold tabular-nums mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {isPositive ? '+' : ''}{movement.quantity} units
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          {[
            { label: 'Product', value: movement.product_name || '—' },
            { label: 'SKU', value: <code className="text-xs bg-slate-800 px-2 py-0.5 rounded">{movement.sku || '—'}</code> },
            { label: 'Stock Before', value: <span className="tabular-nums">{movement.stock_before ?? '—'}</span> },
            { label: 'Stock After', value: <span className="tabular-nums">{movement.stock_after ?? '—'}</span> },
            { label: 'Date', value: formatDate(movement.created_at, 'MMM d, yyyy HH:mm') },
            { label: 'Recorded By', value: movement.created_by || '—' },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-xs font-medium text-slate-500 mb-0.5">{label}</p>
              <p className="text-sm text-slate-200">{value}</p>
            </div>
          ))}
        </div>

        {movement.notes && (
          <div className="pt-4 border-t border-slate-800">
            <p className="text-xs font-medium text-slate-500 mb-1">Notes</p>
            <p className="text-sm text-slate-300 leading-relaxed">{movement.notes}</p>
          </div>
        )}

        {movement.order_id && (
          <div className="pt-4 border-t border-slate-800">
            <p className="text-xs font-medium text-slate-500 mb-1">Related Order</p>
            <Link href={`/orders/${movement.order_id}`} className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
              {movement.order_number || `Order #${movement.order_id}`}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

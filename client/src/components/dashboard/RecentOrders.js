'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatRelativeTime } from '@/utils';
import { ORDER_STATUS_CONFIG } from '@/constants';

const MOCK_ORDERS = [
  { id: '1', order_number: 'ORD-001', customer_name: 'Acme Corp', total_amount: 1250, status: 'PENDING', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: '2', order_number: 'ORD-002', customer_name: 'Globex Inc', total_amount: 840, status: 'CONFIRMED', created_at: new Date(Date.now() - 7200000).toISOString() },
  { id: '3', order_number: 'ORD-003', customer_name: 'Initech', total_amount: 3200, status: 'SHIPPED', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: '4', order_number: 'ORD-004', customer_name: 'Umbrella Co', total_amount: 560, status: 'DELIVERED', created_at: new Date(Date.now() - 172800000).toISOString() },
  { id: '5', order_number: 'ORD-005', customer_name: 'Tyrell Corp', total_amount: 920, status: 'CANCELLED', created_at: new Date(Date.now() - 259200000).toISOString() },
];

const STATUS_VARIANT = {
  PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'purple',
  DELIVERED: 'success', CANCELLED: 'danger',
};

export default function RecentOrders({ orders, isLoading }) {
  const data = orders?.length ? orders : MOCK_ORDERS;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
        <h3 className="section-title">Recent Orders</h3>
        <Link href="/orders" className="flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors">
          View all <ArrowRight size={13} />
        </Link>
      </div>
      <div className="divide-y divide-slate-800">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5">
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-3 w-28" />
                </div>
                <div className="flex items-center gap-3">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-3.5 w-14" />
                </div>
              </div>
            ))
          : data.map((order) => {
              const cfg = ORDER_STATUS_CONFIG[order.status] || {};
              return (
                <Link
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-800/50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-200">{order.order_number}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{order.customer_name} · {formatRelativeTime(order.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={STATUS_VARIANT[order.status] || 'default'} dot>
                      {cfg.label || order.status}
                    </Badge>
                    <span className="text-sm font-semibold text-slate-200 tabular-nums">
                      {formatCurrency(order.total_amount)}
                    </span>
                  </div>
                </Link>
              );
            })}
      </div>
    </div>
  );
}

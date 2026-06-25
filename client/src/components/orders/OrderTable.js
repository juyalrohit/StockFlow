'use client';
import Link from 'next/link';
import { Eye, XCircle } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/utils';
import { ORDER_STATUS_CONFIG } from '@/constants';

const STATUS_VARIANT = {
  PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'purple',
  DELIVERED: 'success', CANCELLED: 'danger',
};

export default function OrderTable({ orders, onCancel }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-800/50">
          <tr>
            <th className="table-header">Order</th>
            <th className="table-header">Customer</th>
            <th className="table-header">Date</th>
            <th className="table-header">Items</th>
            <th className="table-header text-right">Total</th>
            <th className="table-header">Status</th>
            <th className="table-header text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const cfg = ORDER_STATUS_CONFIG[order.status] || {};
            const canCancel = ['PENDING', 'CONFIRMED'].includes(order.status);
            return (
              <tr key={order.id} className="table-row">
                <td className="table-cell">
                  <Link href={`/orders/${order.id}`} className="font-medium text-primary-400 hover:text-primary-300 transition-colors">
                    {order.order_number}
                  </Link>
                </td>
                <td className="table-cell">
                  <div>
                    <p className="text-slate-200 font-medium">{order.customer_name}</p>
                    {order.customer_email && <p className="text-xs text-slate-500">{order.customer_email}</p>}
                  </div>
                </td>
                <td className="table-cell text-slate-400">{formatDate(order.created_at)}</td>
                <td className="table-cell">
                  <span className="text-slate-300">{order.items?.length ?? order.item_count ?? '—'}</span>
                </td>
                <td className="table-cell text-right font-semibold text-slate-200 tabular-nums">
                  {formatCurrency(order.total_amount)}
                </td>
                <td className="table-cell">
                  <Badge variant={STATUS_VARIANT[order.status] || 'default'} dot>
                    {cfg.label || order.status}
                  </Badge>
                </td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/orders/${order.id}`}
                      className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                      title="View"
                    >
                      <Eye size={15} />
                    </Link>
                    {canCancel && (
                      <button
                        onClick={() => onCancel(order)}
                        className="p-1.5 rounded-lg hover:bg-red-500/15 text-slate-400 hover:text-red-400 transition-colors"
                        title="Cancel Order"
                      >
                        <XCircle size={15} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

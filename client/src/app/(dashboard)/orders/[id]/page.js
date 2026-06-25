'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, XCircle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import useOrdersStore from '@/store/ordersStore';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { SkeletonForm } from '@/components/ui/Skeleton';
import OrderStatusStepper from '@/components/orders/OrderStatusStepper';
import { formatCurrency, formatDate, formatRelativeTime } from '@/utils';
import { ORDER_STATUS_CONFIG, ORDER_STATUSES } from '@/constants';

const STATUS_VARIANT = {
  PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'purple',
  DELIVERED: 'success', CANCELLED: 'danger',
};

const NEXT_STATUS = {
  PENDING: 'CONFIRMED',
  CONFIRMED: 'SHIPPED',
  SHIPPED: 'DELIVERED',
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { currentOrder, fetchOrder, cancelOrder, updateOrderStatus, isLoading } = useOrdersStore();
  const [showCancel, setShowCancel] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => { fetchOrder(id); }, [id]);

  const handleCancel = async () => {
    setIsCancelling(true);
    const result = await cancelOrder(id, 'Cancelled by user');
    setIsCancelling(false);
    setShowCancel(false);
    if (result.success) toast.success('Order cancelled');
    else toast.error(result.error || 'Cancel failed');
  };

  const handleAdvanceStatus = async () => {
    const next = NEXT_STATUS[currentOrder?.status];
    if (!next) return;
    setIsUpdating(true);
    const result = await updateOrderStatus(id, next);
    setIsUpdating(false);
    if (result.success) toast.success(`Order status updated to ${next.toLowerCase()}`);
    else toast.error(result.error || 'Update failed');
  };

  if (isLoading || !currentOrder) {
    return (
      <div className="space-y-6 max-w-4xl">
        <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="card p-6"><SkeletonForm fields={5} /></div>
      </div>
    );
  }

  const o = currentOrder;
  const cfg = ORDER_STATUS_CONFIG[o.status] || {};
  const canCancel = ['PENDING', 'CONFIRMED'].includes(o.status);
  const nextStatus = NEXT_STATUS[o.status];

  return (
    <div className="space-y-6 max-w-4xl">
      <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors">
        <ArrowLeft size={14} /> Back to Orders
      </Link>

      <PageHeader
        title={o.order_number}
        description={`Placed ${formatRelativeTime(o.created_at)}`}
        actions={
          <div className="flex gap-2">
            {nextStatus && (
              <Button variant="primary" size="sm" onClick={handleAdvanceStatus} isLoading={isUpdating}>
                <CheckCircle size={14} /> Mark as {nextStatus.charAt(0) + nextStatus.slice(1).toLowerCase()}
              </Button>
            )}
            {canCancel && (
              <Button variant="danger" size="sm" onClick={() => setShowCancel(true)}>
                <XCircle size={14} /> Cancel
              </Button>
            )}
          </div>
        }
      />

      {/* Status stepper */}
      <div className="card p-5">
        <OrderStatusStepper status={o.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Order items */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800">
              <h3 className="section-title">Order Items</h3>
            </div>
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="table-header">Product</th>
                  <th className="table-header text-center">Qty</th>
                  <th className="table-header text-right">Unit Price</th>
                  <th className="table-header text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {(o.items || []).map((item, i) => (
                  <tr key={i} className="table-row">
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-600/15 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-primary-400">
                            {item.product_name?.[0]?.toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-200">{item.product_name}</p>
                          {item.sku && <p className="text-xs text-slate-500">{item.sku}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="table-cell text-center text-slate-300">{item.quantity}</td>
                    <td className="table-cell text-right text-slate-300 tabular-nums">{formatCurrency(item.unit_price)}</td>
                    <td className="table-cell text-right font-semibold text-slate-200 tabular-nums">
                      {formatCurrency(item.quantity * item.unit_price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Customer info */}
          <div className="card p-5">
            <h3 className="section-title mb-4">Customer Information</h3>
            <dl className="grid grid-cols-2 gap-4">
              {[
                { label: 'Customer Name', value: o.customer_name },
                { label: 'Email', value: o.customer_email || '—' },
                { label: 'Phone', value: o.customer_phone || '—' },
                { label: 'Address', value: o.shipping_address || '—' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-medium text-slate-500 mb-0.5">{label}</dt>
                  <dd className="text-sm text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Summary sidebar */}
        <div className="space-y-4">
          <div className="card p-5 space-y-3">
            <h3 className="section-title">Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatCurrency(o.subtotal ?? o.total_amount)}</span>
              </div>
              {o.discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount</span>
                  <span className="tabular-nums">-{formatCurrency(o.discount)}</span>
                </div>
              )}
              {o.tax > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Tax</span>
                  <span className="tabular-nums">{formatCurrency(o.tax)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-slate-100 text-base pt-2 border-t border-slate-800">
                <span>Total</span>
                <span className="tabular-nums">{formatCurrency(o.total_amount)}</span>
              </div>
            </div>
          </div>

          <div className="card p-5 space-y-3">
            <h3 className="section-title">Order Info</h3>
            <div className="space-y-2 text-sm">
              {[
                { label: 'Status', value: <Badge variant={STATUS_VARIANT[o.status] || 'default'} dot>{cfg.label || o.status}</Badge> },
                { label: 'Order #', value: <span className="text-slate-200 font-mono text-xs">{o.order_number}</span> },
                { label: 'Created', value: <span className="text-slate-300">{formatDate(o.created_at, 'MMM d, yyyy HH:mm')}</span> },
                { label: 'Updated', value: <span className="text-slate-300">{formatDate(o.updated_at, 'MMM d, yyyy HH:mm')}</span> },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-slate-500">{label}</span>
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showCancel}
        onClose={() => setShowCancel(false)}
        onConfirm={handleCancel}
        title="Cancel this order?"
        description="Cancelling will restore all reserved stock. This action cannot be undone."
        confirmLabel="Cancel Order"
        isLoading={isCancelling}
      />
    </div>
  );
}

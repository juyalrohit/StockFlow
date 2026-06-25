'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import useOrdersStore from '@/store/ordersStore';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import SearchInput from '@/components/ui/SearchInput';
import Select from '@/components/ui/Select';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { SkeletonTable } from '@/components/ui/Skeleton';
import OrderTable from '@/components/orders/OrderTable';
import { ORDER_STATUSES } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';

export default function OrdersPage() {
  const { orders, pagination, filters, isLoading, fetchOrders, cancelOrder, setFilters, setPage } = useOrdersStore();
  const [search, setSearch] = useState(filters.search || '');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchOrders();
  }, [filters, pagination.page]);

  const handleCancel = async () => {
    if (!cancelTarget) return;
    setIsCancelling(true);
    const result = await cancelOrder(cancelTarget.id, 'Cancelled by user');
    setIsCancelling(false);
    setCancelTarget(null);
    if (result.success) toast.success('Order cancelled');
    else toast.error(result.error || 'Cancel failed');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Orders"
        description={`${pagination.total} orders total`}
        actions={
          <Link href="/orders/new">
            <Button><Plus size={16} /> New Order</Button>
          </Link>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by order number or customer…"
          className="flex-1 max-w-sm"
        />
        <Select
          value={filters.status}
          onChange={(e) => { setFilters({ status: e.target.value }); setPage(1); fetchOrders(); }}
          className="w-full sm:w-44 h-9 text-sm"
        >
          <option value="">All Statuses</option>
          {Object.values(ORDER_STATUSES).map((s) => (
            <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>
          ))}
        </Select>
        <Select
          value={filters.sort}
          onChange={(e) => { setFilters({ sort: e.target.value }); setPage(1); fetchOrders(); }}
          className="w-full sm:w-44 h-9 text-sm"
        >
          <option value="-created_at">Newest first</option>
          <option value="created_at">Oldest first</option>
          <option value="-total_amount">Highest value</option>
          <option value="total_amount">Lowest value</option>
        </Select>
      </div>

      {isLoading ? (
        <SkeletonTable rows={8} cols={6} />
      ) : orders.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={ShoppingCart}
            title="No orders found"
            description={filters.search ? `No results for "${filters.search}"` : 'Create your first order to get started.'}
            action={
              <Link href="/orders/new">
                <Button size="sm"><Plus size={14} /> New Order</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <OrderTable orders={orders} onCancel={setCancelTarget} />
          <div className="px-4 border-t border-slate-800">
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              limit={pagination.limit}
              onPageChange={(p) => { setPage(p); fetchOrders(); }}
            />
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
        title="Cancel this order?"
        description={`Order ${cancelTarget?.order_number} will be cancelled and stock will be restored.`}
        confirmLabel="Cancel Order"
        isLoading={isCancelling}
      />
    </div>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Edit2, Trash2, Package, TrendingDown, History } from 'lucide-react';
import toast from 'react-hot-toast';
import useProductsStore from '@/store/productsStore';
import { stockService } from '@/services/stock.service';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { SkeletonForm } from '@/components/ui/Skeleton';
import StockTimeline from '@/components/stock/StockTimeline';
import { formatCurrency, formatNumber, formatDate, isLowStock } from '@/utils';
import { STOCK_MOVEMENT_CONFIG } from '@/constants';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { currentProduct, fetchProduct, deleteProduct, isLoading } = useProductsStore();
  const [stockHistory, setStockHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchProduct(id);
    loadHistory();
  }, [id]);

  const loadHistory = async () => {
    setHistoryLoading(true);
    try {
      const data = await stockService.getProductStockHistory(id, { limit: 10 });
      setStockHistory(data.results || data.movements || data || []);
    } catch {
      // silently fail
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteProduct(id);
    setIsDeleting(false);
    if (result.success) {
      toast.success('Product deleted');
      router.push('/products');
    } else {
      toast.error(result.error || 'Delete failed');
      setShowDelete(false);
    }
  };

  if (isLoading || !currentProduct) {
    return (
      <div className="space-y-6 max-w-4xl">
        <Link href="/products" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="card p-6"><SkeletonForm fields={6} /></div>
      </div>
    );
  }

  const p = currentProduct;
  const low = isLowStock(p.current_stock, p.reorder_level);

  return (
    <div className="space-y-6 max-w-4xl">
      <Link href="/products" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors">
        <ArrowLeft size={14} /> Back to Products
      </Link>

      <PageHeader
        title={p.name}
        description={`SKU: ${p.sku}`}
        actions={
          <div className="flex gap-2">
            <Link href={`/products/${id}/edit`}>
              <Button variant="secondary" size="sm"><Edit2 size={14} /> Edit</Button>
            </Link>
            <Button variant="danger" size="sm" onClick={() => setShowDelete(true)}>
              <Trash2 size={14} /> Delete
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-6">
            <h3 className="section-title mb-4">Product Details</h3>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              {[
                { label: 'Name', value: p.name },
                { label: 'SKU', value: <code className="text-xs bg-slate-800 px-2 py-0.5 rounded">{p.sku}</code> },
                { label: 'Category', value: <Badge>{p.category || '—'}</Badge> },
                { label: 'Price', value: <span className="font-semibold text-slate-100">{formatCurrency(p.price)}</span> },
                { label: 'Created', value: formatDate(p.created_at) },
                { label: 'Last Updated', value: formatDate(p.updated_at) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-medium text-slate-500 mb-0.5">{label}</dt>
                  <dd className="text-sm text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
            {p.description && (
              <div className="mt-4 pt-4 border-t border-slate-800">
                <dt className="text-xs font-medium text-slate-500 mb-1">Description</dt>
                <dd className="text-sm text-slate-300 leading-relaxed">{p.description}</dd>
              </div>
            )}
          </div>

          {/* Stock History Timeline */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title">Stock History</h3>
              <Link href={`/history?product_id=${id}`} className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors">
                <History size={13} /> View all
              </Link>
            </div>
            <StockTimeline movements={stockHistory} isLoading={historyLoading} />
          </div>
        </div>

        {/* Stock sidebar */}
        <div className="space-y-4">
          <div className={`card p-5 border ${low ? 'border-yellow-500/20' : 'border-green-500/10'}`}>
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${low ? 'bg-yellow-500/15' : 'bg-green-500/15'}`}>
                <Package size={18} className={low ? 'text-yellow-400' : 'text-green-400'} />
              </div>
              <p className="text-sm font-medium text-slate-400">Current Stock</p>
            </div>
            <p className={`text-3xl font-bold tabular-nums ${low ? 'text-yellow-400' : 'text-slate-100'}`}>
              {formatNumber(p.current_stock)}
            </p>
            <p className="text-xs text-slate-500 mt-1">units in stock</p>
            {low && (
              <div className="mt-3 flex items-center gap-1.5 text-xs text-yellow-400 bg-yellow-400/10 rounded-lg px-3 py-2">
                <TrendingDown size={13} />
                Low stock — reorder at {p.reorder_level}
              </div>
            )}
          </div>

          <div className="card p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">Reorder Level</p>
            <p className="text-xl font-bold text-slate-100">{formatNumber(p.reorder_level)}</p>
          </div>

          <Link href="/stock/add" className="block">
            <Button className="w-full justify-center" size="sm">Add Stock</Button>
          </Link>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Delete this product?"
        description={`"${p.name}" will be permanently removed. This action cannot be undone.`}
        confirmLabel="Delete Product"
        isLoading={isDeleting}
      />
    </div>
  );
}

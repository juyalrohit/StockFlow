'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { History, Download, LayoutList, GitBranch } from 'lucide-react';
import useStockStore from '@/store/stockStore';
import { productsService } from '@/services/products.service';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Input from '@/components/ui/Input';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonTable } from '@/components/ui/Skeleton';
import StockHistoryTable from '@/components/history/StockHistoryTable';
import StockTimeline from '@/components/stock/StockTimeline';
import { STOCK_MOVEMENT_TYPES } from '@/constants';

export default function HistoryPageContent() {
  const searchParams = useSearchParams();
  const defaultProductId = searchParams.get('product_id') || '';

  const { history, pagination, filters, isLoading, fetchHistory, setFilters, setPage } = useStockStore();
  const [products, setProducts] = useState([]);
  const [view, setView] = useState('table');

  useEffect(() => {
    if (defaultProductId) setFilters({ product_id: defaultProductId });
    productsService.getProducts({ limit: 200 }).then((data) => {
      setProducts(data.results || data.products || data || []);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [filters, pagination.page]);

  const handleFilterChange = (key, value) => {
    setFilters({ [key]: value });
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Stock History"
        description="Full audit trail of all inventory movements"
        actions={
          <Button variant="secondary" size="sm">
            <Download size={14} /> Export CSV
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
        <Select
          value={filters.product_id}
          onChange={(e) => handleFilterChange('product_id', e.target.value)}
          className="w-full sm:w-52 h-9 text-sm"
        >
          <option value="">All Products</option>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>

        <Select
          value={filters.movement_type}
          onChange={(e) => handleFilterChange('movement_type', e.target.value)}
          className="w-full sm:w-44 h-9 text-sm"
        >
          <option value="">All Types</option>
          {Object.entries(STOCK_MOVEMENT_TYPES).map(([k, v]) => (
            <option key={k} value={v}>{v.replace('_', ' ')}</option>
          ))}
        </Select>

        <Input
          type="date"
          value={filters.start_date}
          onChange={(e) => handleFilterChange('start_date', e.target.value)}
          className="w-full sm:w-40 h-9 text-sm"
        />
        <Input
          type="date"
          value={filters.end_date}
          onChange={(e) => handleFilterChange('end_date', e.target.value)}
          className="w-full sm:w-40 h-9 text-sm"
        />

        <div className="ml-auto flex gap-1 bg-slate-800 rounded-lg p-1">
          <button
            onClick={() => setView('table')}
            className={`p-1.5 rounded-md transition-colors ${view === 'table' ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <LayoutList size={15} />
          </button>
          <button
            onClick={() => setView('timeline')}
            className={`p-1.5 rounded-md transition-colors ${view === 'timeline' ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <GitBranch size={15} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <SkeletonTable rows={8} cols={6} />
      ) : history.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={History}
            title="No stock movements found"
            description="Stock movements will appear here as you add stock, place orders, and make adjustments."
          />
        </div>
      ) : view === 'table' ? (
        <div className="card overflow-hidden">
          <StockHistoryTable movements={history} />
          <div className="px-4 border-t border-slate-800">
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              limit={pagination.limit}
              onPageChange={(p) => { setPage(p); fetchHistory(); }}
            />
          </div>
        </div>
      ) : (
        <div className="card p-6">
          <StockTimeline movements={history} isLoading={isLoading} />
        </div>
      )}
    </div>
  );
}

'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Warehouse } from 'lucide-react';
import useStockStore from '@/store/stockStore';
import useProductsStore from '@/store/productsStore';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import SearchInput from '@/components/ui/SearchInput';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonTable } from '@/components/ui/Skeleton';
import StockProductTable from '@/components/stock/StockProductTable';
import Pagination from '@/components/ui/Pagination';
import { useDebounce } from '@/hooks/useDebounce';

export default function StockPage() {
  const { products, pagination, filters, isLoading, fetchProducts, setFilters, setPage } = useProductsStore();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchProducts();
  }, [filters, pagination.page]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Stock Management"
        description="Monitor and adjust inventory levels"
        actions={
          <Link href="/stock/add">
            <Button><Plus size={16} /> Add Stock</Button>
          </Link>
        }
      />

      <div className="flex gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search products…"
          className="flex-1 max-w-sm"
        />
      </div>

      {isLoading ? (
        <SkeletonTable rows={8} cols={5} />
      ) : products.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Warehouse}
            title="No products found"
            description="Add products first to manage stock levels."
            action={
              <Link href="/products/new">
                <Button size="sm"><Plus size={14} /> Add Product</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <StockProductTable products={products} />
          <div className="px-4 border-t border-slate-800">
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              limit={pagination.limit}
              onPageChange={(p) => { setPage(p); fetchProducts(); }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

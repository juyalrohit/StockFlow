'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import useProductsStore from '@/store/productsStore';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import SearchInput from '@/components/ui/SearchInput';
import Select from '@/components/ui/Select';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { SkeletonTable } from '@/components/ui/Skeleton';
import ProductTable from '@/components/products/ProductTable';
import { PRODUCT_CATEGORIES } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';

export default function ProductsPage() {
  const { products, pagination, filters, isLoading, fetchProducts, deleteProduct, setFilters, setPage } = useProductsStore();
  const [search, setSearch] = useState(filters.search || '');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchProducts();
  }, [filters, pagination.page]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const result = await deleteProduct(deleteTarget.id);
    setIsDeleting(false);
    setDeleteTarget(null);
    if (result.success) toast.success('Product deleted');
    else toast.error(result.error || 'Delete failed');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Products"
        description={`${pagination.total} products total`}
        actions={
          <Link href="/products/new">
            <Button><Plus size={16} /> New Product</Button>
          </Link>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by name or SKU…"
          className="flex-1 max-w-sm"
        />
        <Select
          value={filters.category}
          onChange={(e) => { setFilters({ category: e.target.value }); setPage(1); fetchProducts(); }}
          className="w-full sm:w-44 h-9 text-sm"
        >
          <option value="">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Select
          value={filters.sort}
          onChange={(e) => { setFilters({ sort: e.target.value }); setPage(1); fetchProducts(); }}
          className="w-full sm:w-44 h-9 text-sm"
        >
          <option value="-created_at">Newest first</option>
          <option value="created_at">Oldest first</option>
          <option value="name">Name A–Z</option>
          <option value="-name">Name Z–A</option>
          <option value="price">Price: Low–High</option>
          <option value="-price">Price: High–Low</option>
        </Select>
      </div>

      {/* Table */}
      {isLoading ? (
        <SkeletonTable rows={8} cols={6} />
      ) : products.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Package}
            title="No products found"
            description={filters.search ? `No results for "${filters.search}"` : 'Add your first product to get started.'}
            action={
              <Link href="/products/new">
                <Button size="sm"><Plus size={14} /> Add Product</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <ProductTable products={products} onDelete={setDeleteTarget} />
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

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete product?"
        description={`"${deleteTarget?.name}" will be permanently removed along with all associated stock history.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
      />
    </div>
  );
}

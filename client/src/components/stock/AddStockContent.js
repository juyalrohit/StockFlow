'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import useStockStore from '@/store/stockStore';
import { productsService } from '@/services/products.service';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';

const MOVEMENT_TYPES = [
  { value: 'STOCK_IN', label: 'Stock In — Receive new inventory' },
  { value: 'ADJUSTMENT', label: 'Adjustment — Correct stock count' },
];

export default function AddStockContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultProductId = searchParams.get('product_id') || '';
  const { addStock, adjustStock, isLoading } = useStockStore();
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      product_id: defaultProductId,
      movement_type: 'STOCK_IN',
      quantity: '',
      notes: '',
    },
  });

  const movementType = watch('movement_type');
  const watchedProductId = watch('product_id');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await productsService.getProducts({ limit: 200 });
        setProducts(data.results || data.products || data || []);
      } catch {
        toast.error('Failed to load products');
      } finally {
        setProductsLoading(false);
      }
    };
    load();
  }, []);

  const onSubmit = async (data) => {
    const payload = {
      product_id: data.product_id,
      quantity: Number(data.quantity),
      notes: data.notes,
    };
    const fn = data.movement_type === 'ADJUSTMENT' ? adjustStock : addStock;
    const result = await fn(payload);
    if (result.success) {
      toast.success(data.movement_type === 'ADJUSTMENT' ? 'Stock adjusted!' : 'Stock added!');
      router.push('/stock');
    } else {
      toast.error(result.error || 'Operation failed');
    }
  };

  const selectedProduct = products.find((p) => String(p.id) === String(watchedProductId));

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Link href="/stock" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors mb-4">
          <ArrowLeft size={14} /> Back to Stock
        </Link>
        <PageHeader title="Add Stock" description="Record incoming stock or adjust inventory levels" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="card p-6 space-y-4">
          <Select label="Movement Type" {...register('movement_type', { required: true })}>
            {MOVEMENT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </Select>

          <Select
            label="Product"
            error={errors.product_id?.message}
            disabled={productsLoading}
            {...register('product_id', { required: 'Please select a product' })}
          >
            <option value="">Select product…</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — Current stock: {p.current_stock}
              </option>
            ))}
          </Select>

          {selectedProduct && (
            <div className="flex gap-4 p-3 rounded-lg bg-slate-800/50 border border-slate-700 text-sm">
              <div>
                <p className="text-slate-500 text-xs mb-0.5">Current Stock</p>
                <p className="font-semibold text-slate-200">{selectedProduct.current_stock}</p>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <p className="text-slate-500 text-xs mb-0.5">Reorder Level</p>
                <p className="font-semibold text-slate-200">{selectedProduct.reorder_level}</p>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <p className="text-slate-500 text-xs mb-0.5">SKU</p>
                <p className="font-mono text-xs text-slate-300">{selectedProduct.sku}</p>
              </div>
            </div>
          )}

          <Input
            label={movementType === 'ADJUSTMENT' ? 'Adjustment Quantity (negative to reduce)' : 'Quantity to Add'}
            type="number"
            placeholder={movementType === 'ADJUSTMENT' ? 'e.g. -5 or 10' : 'e.g. 50'}
            hint={movementType === 'ADJUSTMENT' ? 'Use a negative value to decrease stock' : 'Number of units to add to current stock'}
            error={errors.quantity?.message}
            {...register('quantity', {
              required: 'Quantity is required',
              validate: (v) => {
                const n = Number(v);
                if (isNaN(n)) return 'Must be a number';
                if (movementType === 'STOCK_IN' && n <= 0) return 'Must be greater than 0';
                if (n === 0) return 'Cannot be zero';
                return true;
              },
            })}
          />

          <Textarea
            label="Notes (optional)"
            placeholder="e.g. PO #12345, Supplier: Acme Co, Reason for adjustment…"
            rows={3}
            {...register('notes')}
          />
        </div>

        <div className="flex justify-end gap-3">
          <Link href="/stock">
            <Button variant="secondary">Cancel</Button>
          </Link>
          <Button type="submit" isLoading={isLoading}>
            {movementType === 'ADJUSTMENT' ? 'Save Adjustment' : 'Add Stock'}
          </Button>
        </div>
      </form>
    </div>
  );
}

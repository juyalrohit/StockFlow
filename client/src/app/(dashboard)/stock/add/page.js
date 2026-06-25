import { Suspense } from 'react';
import AddStockContent from '@/components/stock/AddStockContent';

export default function AddStockPage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading…</div>}>
      <AddStockContent />
    </Suspense>
  );
}

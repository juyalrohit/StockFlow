'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import useProductsStore from '@/store/productsStore';
import PageHeader from '@/components/ui/PageHeader';
import ProductForm from '@/components/products/ProductForm';

export default function NewProductPage() {
  const router = useRouter();
  const { createProduct, isLoading } = useProductsStore();

  const onSubmit = async (data) => {
    const result = await createProduct(data);
    if (result.success) {
      toast.success('Product created successfully!');
      router.push('/products');
    } else {
      toast.error(result.error || 'Failed to create product');
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href="/products" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors mb-4">
          <ArrowLeft size={14} /> Back to Products
        </Link>
        <PageHeader
          title="New Product"
          description="Add a new product to your inventory"
        />
      </div>
      <div className="card p-6">
        <ProductForm onSubmit={onSubmit} isLoading={isLoading} submitLabel="Create Product" />
      </div>
    </div>
  );
}

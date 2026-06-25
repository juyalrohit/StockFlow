'use client';
import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import useProductsStore from '@/store/productsStore';
import PageHeader from '@/components/ui/PageHeader';
import ProductForm from '@/components/products/ProductForm';
import { SkeletonForm } from '@/components/ui/Skeleton';

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { currentProduct, fetchProduct, updateProduct, isLoading } = useProductsStore();

  useEffect(() => {
    fetchProduct(id);
  }, [id]);

  const onSubmit = async (data) => {
    const result = await updateProduct(id, data);
    if (result.success) {
      toast.success('Product updated!');
      router.push(`/products/${id}`);
    } else {
      toast.error(result.error || 'Update failed');
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href={`/products/${id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors mb-4">
          <ArrowLeft size={14} /> Back to Product
        </Link>
        <PageHeader
          title="Edit Product"
          description={currentProduct?.name || 'Loading…'}
        />
      </div>
      <div className="card p-6">
        {isLoading || !currentProduct ? (
          <SkeletonForm fields={6} />
        ) : (
          <ProductForm
            defaultValues={currentProduct}
            onSubmit={onSubmit}
            isLoading={isLoading}
            submitLabel="Save Changes"
          />
        )}
      </div>
    </div>
  );
}

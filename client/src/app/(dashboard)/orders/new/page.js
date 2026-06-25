'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import useOrdersStore from '@/store/ordersStore';
import { productsService } from '@/services/products.service';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { formatCurrency } from '@/utils';

export default function NewOrderPage() {
  const router = useRouter();
  const { createOrder, isLoading } = useOrdersStore();
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    shippingAddress: '',
    items: [
      {
        productId: '',
        quantity: 1,
        unitPrice: 0,
      },
    ],
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productsService.getProducts({ limit: 200 });
        setProducts(data.results || data.products || data || []);
      } catch {
        toast.error('Failed to load products');
      } finally {
        setProductsLoading(false);
      }
    };
    loadProducts();
  }, []);

  const handleChange = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData((current) => {
      const nextItems = current.items.map((item, itemIndex) => {
        if (itemIndex !== index) return item;

        const nextItem = { ...item, [field]: value };

        if (field === 'productId') {
          const product = products.find((productItem) => String(productItem.id) === String(value));
          nextItem.unitPrice = product ? Number(product.price) : 0;
        }

        return nextItem;
      });

      return {
        ...current,
        items: nextItems,
      };
    });

    setErrors((current) => ({
      ...current,
      items: current.items ? current.items.filter((_, itemIndex) => itemIndex !== index) : current.items,
    }));
  };

  const addItem = () => {
    setFormData((current) => ({
      ...current,
      items: [...current.items, { productId: '', quantity: 1, unitPrice: 0 }],
    }));
  };

  const removeItem = (index) => {
    setFormData((current) => ({
      ...current,
      items: current.items.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'Customer name is required';
    }

    if (!formData.items.length) {
      nextErrors.items = { root: 'At least one item is required' };
    } else {
      const itemErrors = formData.items.map((item) => {
        const currentErrors = {};
        if (!item.productId) currentErrors.productId = 'Select a product';
        if (!item.quantity || Number(item.quantity) < 1) currentErrors.quantity = 'Min 1';
        return currentErrors;
      });

      if (itemErrors.some((itemError) => Object.keys(itemError).length > 0)) {
        nextErrors.items = itemErrors;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const grandTotal = formData.items.reduce((sum, item) => {
    return sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
  }, 0);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const payload = {
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerPhone: formData.customerPhone,
      shippingAddress: formData.shippingAddress,
      items: formData.items.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity),
        unitPrice: Number(item.unitPrice),
      })),
    };

    const result = await createOrder(payload);
    if (result.success) {
      toast.success('Order created!');
      router.push(`/orders/${result.data.id}`);
    } else {
      toast.error(result.error || 'Failed to create order');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors mb-4">
          <ArrowLeft size={14} /> Back to Orders
        </Link>
        <PageHeader title="New Order" description="Create a new customer order" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Customer info */}
        <div className="card p-6 space-y-4">
          <h3 className="section-title">Customer Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Customer Name"
              placeholder="Acme Corporation"
              error={errors.customerName}
              value={formData.customerName}
              onChange={(e) => handleChange('customerName', e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              placeholder="contact@acme.com"
              value={formData.customerEmail}
              onChange={(e) => handleChange('customerEmail', e.target.value)}
            />
            <Input
              label="Phone"
              placeholder="+1 555 000 0000"
              value={formData.customerPhone}
              onChange={(e) => handleChange('customerPhone', e.target.value)}
            />
            <Input
              label="Shipping Address"
              placeholder="123 Main St, City, Country"
              value={formData.shippingAddress}
              onChange={(e) => handleChange('shippingAddress', e.target.value)}
            />
          </div>
        </div>

        {/* Order items */}
        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="section-title">Order Items</h3>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={addItem}
            >
              <Plus size={14} /> Add Item
            </Button>
          </div>

          {formData.items.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              No items added yet. Click &ldquo;Add Item&rdquo; to get started.
            </div>
          ) : (
            <div className="space-y-3">
              {formData.items.map((field, index) => (
                <div key={index} className="flex gap-3 items-start p-3 rounded-lg bg-slate-800/50 border border-slate-800">
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Select
                      label={index === 0 ? 'Product' : undefined}
                      error={errors.items?.[index]?.productId}
                      disabled={productsLoading}
                      value={field.productId}
                      onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                    >
                      <option value="">Select product</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (Stock: {p.current_stock})
                        </option>
                      ))}
                    </Select>
                    <Input
                      label={index === 0 ? 'Quantity' : undefined}
                      type="number"
                      min="1"
                      placeholder="1"
                      error={errors.items?.[index]?.quantity}
                      value={field.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                    />
                    <Input
                      label={index === 0 ? 'Unit Price' : undefined}
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={field.unitPrice}
                      onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                    />
                  </div>
                  <div className={index === 0 ? 'mt-7' : 'mt-0'}>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="p-2 rounded-lg hover:bg-red-500/15 text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-0.5">Grand Total</p>
                  <p className="text-2xl font-bold text-slate-100 tabular-nums">{formatCurrency(grandTotal)}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <Link href="/orders">
            <Button variant="secondary">Cancel</Button>
          </Link>
          <Button type="submit" isLoading={isLoading} disabled={formData.items.length === 0}>
            <ShoppingCart size={16} /> Create Order
          </Button>
        </div>
      </form>
    </div>
  );
}


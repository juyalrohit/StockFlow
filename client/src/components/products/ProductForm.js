'use client';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import { PRODUCT_CATEGORIES } from '@/constants';
import { useState } from 'react';

export default function ProductForm({ defaultValues = {}, onSubmit, isLoading, submitLabel = 'Save Product' }) {

 const [formData, setFormData] = useState({
  name: defaultValues.name || "",
  sku: defaultValues.sku || "",
  description: defaultValues.description || "",
  category: defaultValues.category || "",
  price: defaultValues.price || "",
  current_stock:
    defaultValues.current_stock ??
    defaultValues.stock_quantity ??
    0,
  reorder_level:
    defaultValues.reorder_level ?? 0,
});

const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = (e) => {
  e.preventDefault();

  const newErrors = {};

  if (!formData.name.trim())
    newErrors.name = "Product name is required";

  if (!formData.sku.trim())
    newErrors.sku = "SKU is required";

  if (!formData.category)
    newErrors.category = "Category is required";

  if (formData.price === "")
    newErrors.price = "Price is required";

  if (formData.current_stock === "")
    newErrors.current_stock = "Stock quantity is required";

  if (formData.reorder_level === "")
    newErrors.reorder_level = "Reorder level is required";

  setErrors(newErrors);

  if (Object.keys(newErrors).length) return;

  onSubmit(formData);
};

const [errors, setErrors] = useState({});
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input
          label="Product Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          label="SKU"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          error={errors.sku}
        />
      </div>

      <Textarea
        label="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Select
          label="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          error={errors.category}
        >
          <option value="">Select category…</option>
          {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>

        <Input
          type="number"
          label="Price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          error={errors.price}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input
          label="Initial Stock Quantity"
          name="current_stock"
          type="number"
          min="0"
          placeholder="0"
          hint="Starting inventory count"
          value={formData.current_stock}
          onChange={handleChange}
          error={errors.current_stock}
        />
        <Input
          label="Reorder Level"
          name="reorder_level"
          type="number"
          min="0"
          placeholder="10"
          hint="Alert triggers when stock falls to this level"
          value={formData.reorder_level}
          onChange={handleChange}
          error={errors.reorder_level}
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" isLoading={isLoading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

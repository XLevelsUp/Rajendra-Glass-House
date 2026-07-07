import { ProductForm } from '@/components/admin/ProductForm';

export default function NewProductPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Add Product</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Fill in the details below. The product will appear on the public site immediately if published.
        </p>
      </div>
      <ProductForm />
    </div>
  );
}

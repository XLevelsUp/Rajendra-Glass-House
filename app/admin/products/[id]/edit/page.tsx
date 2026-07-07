import { createAdminClient } from '@/lib/supabase/server';
import { ProductForm } from '@/components/admin/ProductForm';
import { notFound } from 'next/navigation';
import type { DbProduct } from '@/lib/supabase/types';

interface EditProductPageProps {
  params: {
    id: string;
  };
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const supabase = await createAdminClient();
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!product) {
    notFound();
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Edit Product</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Modify the product details below.
        </p>
      </div>
      <ProductForm product={product as DbProduct} />
    </div>
  );
}

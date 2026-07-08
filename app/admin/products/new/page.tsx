import { createAdminClient } from '@/lib/supabase/server';
import { ProductForm } from '@/components/admin/ProductForm';
import { buildCategoryTree, type DbCategory } from '@/lib/supabase/types';

export default async function NewProductPage() {
  const supabase = await createAdminClient();
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Add Product</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Fill in the details below. The product will appear on the public site immediately if published.
        </p>
      </div>
      <ProductForm categories={buildCategoryTree((categories ?? []) as DbCategory[])} />
    </div>
  );
}

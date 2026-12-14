import { createAdminClient } from '@/lib/supabase/server';
import { ProductForm } from '@/components/admin/ProductForm';
import { notFound } from 'next/navigation';
import { buildCategoryTree, type DbProduct, type DbCategory } from '@/lib/supabase/types';

interface EditProductPageProps {
  params: {
    id: string;
  };
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const supabase = await createAdminClient();
  const [{ data: product }, { data: activeCategories }] = await Promise.all([
    supabase.from('products').select('*').eq('id', params.id).single(),
    supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true }),
  ]);

  if (!product) {
    notFound();
  }

  const p = product as DbProduct;
  const categories = buildCategoryTree((activeCategories ?? []) as DbCategory[]);

  // The category/subcategory this product is currently tagged with may have
  // been deactivated since. Inject it (marked inactive) rather than silently
  // omitting it — otherwise saving without touching the dropdown would
  // reassign the product to whatever category happens to be first, or wipe
  // its subcategory.
  let currentCat = categories.find((c) => c.id === p.category);
  if (!currentCat && p.category) {
    const { data: catRow } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', p.category)
      .is('parent_id', null)
      .maybeSingle();
    if (catRow) {
      currentCat = { id: catRow.slug, label: catRow.name, isActive: catRow.is_active, subCategories: [] };
      categories.push(currentCat);
    }
  }
  if (currentCat && p.sub_category && !currentCat.subCategories.some((s) => s.id === p.sub_category)) {
    const { data: subRow } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', p.sub_category)
      .maybeSingle();
    if (subRow) {
      currentCat.subCategories.push({ id: subRow.slug, label: subRow.name, isActive: subRow.is_active });
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Edit Product</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Modify the product details below.
        </p>
      </div>
      <ProductForm product={p} categories={categories} />
    </div>
  );
}

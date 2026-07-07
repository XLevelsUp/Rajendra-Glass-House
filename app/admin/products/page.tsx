import { createAdminClient } from '@/lib/supabase/server';
import { ProductsTable } from '@/components/admin/ProductsTable';
import type { DbProduct } from '@/lib/supabase/types';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function AdminProductsPage() {
  const supabase = await createAdminClient();
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-ink-950">Products</h1>
          <p className="text-ink-500 text-sm font-medium mt-1">
            {products?.length ?? 0} total products
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-dark text-ink-950 font-bold text-sm rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-gold/20 hover:-translate-y-0.5"
        >
          <Plus size={15} /> Add Product
        </Link>
      </div>

      <ProductsTable products={(products ?? []) as DbProduct[]} />
    </div>
  );
}

import { createAdminClient } from '@/lib/supabase/server';
import { StatsCard } from '@/components/admin/StatsCard';
import { Package, Wrench, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboard() {
  const supabase = await createAdminClient();

  const [
    { count: totalProducts },
    { count: publishedProducts },
    { count: totalServices },
    { count: publishedServices },
    { data: recentProducts },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('services').select('*', { count: 'exact', head: true }),
    supabase.from('services').select('*', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('products').select('id, name, category_label, is_published, created_at').order('created_at', { ascending: false }).limit(5),
  ]);

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Dashboard</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Welcome back. Here&apos;s a snapshot of your content.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatsCard
          label="Total Products"
          value={totalProducts ?? 0}
          icon={<Package size={18} />}
        />
        <StatsCard
          label="Published"
          value={publishedProducts ?? 0}
          sub="products visible on site"
          icon={<Eye size={18} />}
          accent
        />
        <StatsCard
          label="Total Services"
          value={totalServices ?? 0}
          icon={<Wrench size={18} />}
        />
        <StatsCard
          label="Published"
          value={publishedServices ?? 0}
          sub="services visible on site"
          icon={<Eye size={18} />}
          accent
        />
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <Link
          href="/admin/products/new"
          className="bg-white border border-ink-200 rounded-2xl p-5 flex items-center gap-3 hover:border-gold/50 hover:shadow-sm transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
            <Package size={18} />
          </div>
          <div>
            <p className="font-bold text-ink-950 text-sm group-hover:text-gold transition-colors">
              Add Product
            </p>
            <p className="text-ink-400 text-xs font-medium">Add to the catalogue</p>
          </div>
        </Link>
        <Link
          href="/admin/services/new"
          className="bg-white border border-ink-200 rounded-2xl p-5 flex items-center gap-3 hover:border-gold/50 hover:shadow-sm transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
            <Wrench size={18} />
          </div>
          <div>
            <p className="font-bold text-ink-950 text-sm group-hover:text-gold transition-colors">
              Add Service
            </p>
            <p className="text-ink-400 text-xs font-medium">Add to the portfolio</p>
          </div>
        </Link>
      </div>

      {/* Recent products */}
      <div className="bg-white rounded-2xl border border-ink-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink-100">
          <h2 className="font-bold text-ink-950 text-sm">Recently Added Products</h2>
          <Link href="/admin/products" className="text-xs font-bold text-gold hover:text-gold-dark">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-ink-50">
          {recentProducts?.length === 0 && (
            <p className="px-6 py-8 text-ink-400 text-sm text-center font-medium">
              No products yet. <Link href="/admin/products/new" className="text-gold underline">Add your first one.</Link>
            </p>
          )}
          {recentProducts?.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-6 py-3.5">
              <div>
                <p className="font-semibold text-ink-900 text-sm">{p.name}</p>
                <p className="text-ink-400 text-xs font-medium">{p.category_label}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    p.is_published
                      ? 'bg-green-50 text-green-700'
                      : 'bg-ink-100 text-ink-500'
                  }`}
                >
                  {p.is_published ? <Eye size={10} /> : <EyeOff size={10} />}
                  {p.is_published ? 'Live' : 'Draft'}
                </span>
                <Link
                  href={`/admin/products/${p.id}/edit`}
                  className="text-xs font-bold text-gold hover:text-gold-dark"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

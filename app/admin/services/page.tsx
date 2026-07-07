import { createAdminClient } from '@/lib/supabase/server';
import { ServicesTable } from '@/components/admin/ServicesTable';
import type { DbService } from '@/lib/supabase/types';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function AdminServicesPage() {
  const supabase = await createAdminClient();
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-ink-950">Services</h1>
          <p className="text-ink-500 text-sm font-medium mt-1">
            {services?.length ?? 0} total services
          </p>
        </div>
        <Link
          href="/admin/services/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-dark text-ink-950 font-bold text-sm rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-gold/20 hover:-translate-y-0.5"
        >
          <Plus size={15} /> Add Service
        </Link>
      </div>

      <ServicesTable services={(services ?? []) as DbService[]} />
    </div>
  );
}

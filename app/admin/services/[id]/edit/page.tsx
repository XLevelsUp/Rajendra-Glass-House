import { createAdminClient } from '@/lib/supabase/server';
import { ServiceForm } from '@/components/admin/ServiceForm';
import { notFound } from 'next/navigation';
import type { DbService } from '@/lib/supabase/types';

interface EditServicePageProps {
  params: {
    id: string;
  };
}

export default async function EditServicePage({ params }: EditServicePageProps) {
  const supabase = await createAdminClient();
  const { data: service } = await supabase
    .from('services')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!service) {
    notFound();
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Edit Service</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Modify the service/portfolio details below.
        </p>
      </div>
      <ServiceForm service={service as DbService} />
    </div>
  );
}

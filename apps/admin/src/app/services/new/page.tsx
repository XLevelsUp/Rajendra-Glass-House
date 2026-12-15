import { ServiceForm } from '@/components/admin/ServiceForm';

export default function NewServicePage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-950">Add Service</h1>
        <p className="text-ink-500 text-sm font-medium mt-1">
          Create a new service/portfolio item. It will appear on the public site immediately if published.
        </p>
      </div>
      <ServiceForm />
    </div>
  );
}

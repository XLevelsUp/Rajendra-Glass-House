import { AdminSidebar } from '@/components/admin/AdminSidebar';

export const metadata = { title: 'Admin — Rajendra Glass House' };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    // Fixed overlay covers the public site Header/Footer entirely
    <div className="fixed inset-0 z-[9999] flex bg-ink-100 overflow-hidden">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto bg-[#F4F5F7]">
        {children}
      </main>
    </div>
  );
}

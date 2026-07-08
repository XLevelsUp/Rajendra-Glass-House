import { AdminLayoutWrapper } from '@/components/admin/AdminLayoutWrapper';

export const metadata = { title: 'Admin — Rajendra Glass House' };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminLayoutWrapper>{children}</AdminLayoutWrapper>;
}

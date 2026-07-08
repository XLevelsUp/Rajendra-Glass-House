'use client';

import { usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

interface AdminLayoutWrapperProps {
  children: React.ReactNode;
}

export function AdminLayoutWrapper({ children }: AdminLayoutWrapperProps) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  return (
    <div className="fixed inset-0 z-[9999] flex bg-ink-100 overflow-hidden">
      {!isLoginPage && <AdminSidebar />}
      <main className="flex-1 overflow-y-auto bg-[#F4F5F7]">
        {children}
      </main>
    </div>
  );
}

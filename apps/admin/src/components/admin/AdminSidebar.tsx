'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/app/actions/auth';
import {
  LayoutDashboard,
  Package,
  Wrench,
  LogOut,
} from 'lucide-react';

const NAV = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/products', label: 'Products', icon: Package, exact: false },
  { href: '/services', label: 'Services', icon: Wrench, exact: false },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 flex-shrink-0 bg-ink-950 flex flex-col h-full">
      {/* Brand */}
      <div className="px-5 py-6 border-b border-ink-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center flex-shrink-0">
            <span className="text-ink-950 font-serif font-bold text-sm">R</span>
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight truncate">
              Rajendra Glass
            </p>
            <p className="text-ink-400 text-[10px] font-medium">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const isActive = exact
            ? pathname === href
            : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-gold text-ink-950'
                  : 'text-ink-400 hover:text-white hover:bg-ink-800'
              }`}
            >
              <Icon
                size={16}
                className={`flex-shrink-0 transition-colors ${
                  isActive ? 'text-ink-950' : 'text-ink-500 group-hover:text-white'
                }`}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom: view site + logout */}
      <div className="px-3 py-4 border-t border-ink-800 space-y-0.5">
        <a
          href="https://rajendraglasshouse.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-ink-400 hover:text-white hover:bg-ink-800 transition-all duration-150"
        >
          <span className="text-[13px]">↗</span>
          View Site
        </a>
        <form action={signOut}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-ink-400 hover:text-red-400 hover:bg-ink-800 transition-all duration-150 cursor-pointer"
          >
            <LogOut size={16} className="flex-shrink-0" />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}

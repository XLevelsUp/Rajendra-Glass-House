import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import './globals.css';
import { AdminLayoutWrapper } from '@/components/admin/AdminLayoutWrapper';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-heading' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

// Admin always shows live database data: never prerender or cache pages.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin — Rajendra Glass House',
  // The admin panel must never appear in search results
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <AdminLayoutWrapper>{children}</AdminLayoutWrapper>
      </body>
    </html>
  );
}

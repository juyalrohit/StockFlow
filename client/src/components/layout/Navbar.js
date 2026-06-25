'use client';
import { Menu, Bell, ChevronRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import useUIStore from '@/store/uiStore';
import useAuthStore from '@/store/authStore';

const BREADCRUMB_LABELS = {
  dashboard: 'Dashboard',
  products: 'Products',
  orders: 'Orders',
  stock: 'Stock',
  history: 'Stock History',
  settings: 'Settings',
  profile: 'Profile',
  account: 'Account',
  new: 'New',
  edit: 'Edit',
  add: 'Add Stock',
};

function useBreadcrumbs() {
  const pathname = usePathname();
  const parts = pathname.split('/').filter(Boolean);

  return parts.map((part, i) => {
    const href = '/' + parts.slice(0, i + 1).join('/');
    const isId = /^[a-f0-9-]{6,}$/.test(part) || /^\d+$/.test(part);
    const label = isId ? `#${part.slice(0, 8)}` : (BREADCRUMB_LABELS[part] ?? part);
    return { href, label, isLast: i === parts.length - 1 };
  });
}

export default function Navbar() {
  const { toggleSidebar } = useUIStore();
  const { user } = useAuthStore();
  const breadcrumbs = useBreadcrumbs();

  return (
    <header className="h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 flex items-center px-4 gap-4 sticky top-0 z-30">
      <button
        onClick={toggleSidebar}
        className="lg:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-sm flex-1 min-w-0">
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb.href} className="flex items-center gap-1.5 min-w-0">
            {i > 0 && <ChevronRight size={13} className="text-slate-600 flex-shrink-0" />}
            {crumb.isLast ? (
              <span className="font-medium text-slate-200 truncate">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className="text-slate-500 hover:text-slate-300 transition-colors truncate"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary-500" />
        </button>
        <Link
          href="/settings/profile"
          className="w-8 h-8 rounded-full bg-primary-600/30 flex items-center justify-center text-xs font-semibold text-primary-400 hover:bg-primary-600/50 transition-colors"
        >
          {user?.name?.[0]?.toUpperCase() ?? 'U'}
        </Link>
      </div>
    </header>
  );
}

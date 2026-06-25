'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Package, ShoppingCart, Warehouse, History,
  Settings, Zap, X, LogOut
} from 'lucide-react';
import { cn } from '@/utils';
import useUIStore from '@/store/uiStore';
import useAuthStore from '@/store/authStore';
import { SIDEBAR_LINKS } from '@/constants';

const ICONS = { LayoutDashboard, Package, ShoppingCart, Warehouse, History, Settings };

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { sidebarOpen, closeSidebar } = useUIStore();
  const { user, logout } = useAuthStore();

  const isActive = (href) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-60 bg-slate-950 border-r border-slate-800 z-50 flex flex-col',
          'transition-transform duration-300 ease-in-out',
          'lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-slate-800">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-100 tracking-tight">StockFlow</span>
          </Link>
          <button
            onClick={closeSidebar}
            className="lg:hidden p-1 rounded-lg hover:bg-slate-800 text-slate-400"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="px-2 mb-2 text-[10px] font-semibold text-slate-600 uppercase tracking-widest">
            Navigation
          </p>
          <ul className="space-y-0.5">
            {SIDEBAR_LINKS.map(({ href, label, icon }) => {
              const Icon = ICONS[icon];
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeSidebar}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                      active
                        ? 'bg-primary-600/15 text-primary-400 border border-primary-500/20'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    )}
                  >
                    {Icon && (
                      <Icon
                        size={16}
                        className={cn(active ? 'text-primary-400' : 'text-slate-500')}
                      />
                    )}
                    {label}
                    {active && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-3 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-900">
            <div className="w-8 h-8 rounded-full bg-primary-600/30 flex items-center justify-center text-xs font-semibold text-primary-400 flex-shrink-0">
              {user?.name?.[0]?.toUpperCase() ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-200 truncate">{user?.name ?? 'User'}</p>
              <p className="text-xs text-slate-500 truncate">{user?.role ?? 'Admin'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-400 transition-colors"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

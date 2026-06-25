'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Spinner from '@/components/ui/Spinner';
import useAuthStore from '@/store/authStore';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const { user, isCheckingAuth, initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (!isCheckingAuth && !user) {
      router.replace('/login');
    }
  }, [isCheckingAuth, router, user]);

  if (isCheckingAuth && !user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="lg:pl-60 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';

export function useAuth(options = {}) {
  const { redirect = true, redirectTo = '/login' } = options;
  const router = useRouter();
  const { user, isLoading, isCheckingAuth, initializeAuth } = useAuthStore();
  const isAuthenticated = !!user;

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (!isCheckingAuth && !isAuthenticated && redirect) {
      router.replace(redirectTo);
    }
  }, [isAuthenticated, isCheckingAuth, redirect, redirectTo, router]);

  return { user, isAuthenticated, isLoading: isLoading || isCheckingAuth };
}

export function useRequireAuth() {
  return useAuth({ redirect: true });
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '@/services/auth.service';
import { getErrorMessage } from '@/utils';

const normalizeUser = (payload) => payload?.user ?? payload ?? null;

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isCheckingAuth: false,
      error: null,

      isAuthenticated: () => !!get().user,

      initializeAuth: async () => {
        if (get().isCheckingAuth) return { success: false };

        set({ isCheckingAuth: true, error: null });
        try {
          const data = await authService.getMe();
          const user = normalizeUser(data);
          set({ user, isCheckingAuth: false });
          return { success: true, user };
        } catch (error) {
          set({ user: null, isCheckingAuth: false });
          return { success: false, error: getErrorMessage(error) };
        }
      },

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const data = await authService.login(credentials);
          const user = normalizeUser(data);
          set({ user, isLoading: false });
          return { success: true, user };
        } catch (error) {
          const message = getErrorMessage(error);
          set({ error: message, isLoading: false });
          return { success: false, error: message };
        }
      },

      logout: async () => {
        try {
          await authService.logout();
        } catch {
          // Best effort logout; clear local session either way.
        }
        set({ user: null, error: null, isCheckingAuth: false });
      },

      updateUser: (userData) => {
        set((state) => ({ user: { ...state.user, ...userData } }));
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
);

export default useAuthStore;

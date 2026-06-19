import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '../types';
import { stitchClient } from '../lib/stitch';

interface AuthState {
  currentUser: User | null;
  isLoggedIn: boolean;
  darkMode: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (email: string, passwordHash: string) => Promise<User>;
  signup: (name: string, email: string, passwordHash: string) => Promise<User>;
  logout: () => void;
  setRole: (role: UserRole) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  toggleDarkMode: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isLoggedIn: false,
      darkMode: false,
      isLoading: false,
      error: null,

      login: async (email, passwordHash) => {
        set({ isLoading: true, error: null });
        try {
          const user = await stitchClient.auth.login(email, passwordHash);
          set({ currentUser: user, isLoggedIn: true, isLoading: false });
          return user;
        } catch (err: any) {
          set({ error: err.message || 'Login failed', isLoading: false });
          throw err;
        }
      },

      signup: async (name, email, passwordHash) => {
        set({ isLoading: true, error: null });
        try {
          const user = await stitchClient.auth.signup(name, email, passwordHash);
          set({ currentUser: user, isLoggedIn: true, isLoading: false });
          return user;
        } catch (err: any) {
          set({ error: err.message || 'Signup failed', isLoading: false });
          throw err;
        }
      },

      logout: () => {
        set({ currentUser: null, isLoggedIn: false, error: null });
      },

      setRole: async (role) => {
        const user = get().currentUser;
        if (!user) return;
        
        set({ isLoading: true, error: null });
        try {
          const updated = await stitchClient.auth.updateRole(user.id, role);
          set({ currentUser: updated, isLoading: false });
        } catch (err: any) {
          set({ error: err.message, isLoading: false });
        }
      },

      updateProfile: async (updates) => {
        const user = get().currentUser;
        if (!user) return;

        set({ isLoading: true, error: null });
        try {
          const updated = await stitchClient.auth.updateProfile(user.id, updates);
          set({ currentUser: updated, isLoading: false });
        } catch (err: any) {
          set({ error: err.message, isLoading: false });
        }
      },

      toggleDarkMode: () => {
        const next = !get().darkMode;
        set({ darkMode: next });
        if (next) {
          document.body.classList.add('dark');
        } else {
          document.body.classList.remove('dark');
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'hacksphere_auth_session',
      partialize: (state) => ({ 
        currentUser: state.currentUser, 
        isLoggedIn: state.isLoggedIn,
        darkMode: state.darkMode 
      }),
      onRehydrateStorage: () => (state) => {
        // Sync body class on load
        if (state?.darkMode) {
          document.body.classList.add('dark');
        } else {
          document.body.classList.remove('dark');
        }
      }
    }
  )
);

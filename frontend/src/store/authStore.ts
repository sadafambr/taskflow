import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '../types';
import { auth as authApi } from '../lib/api';

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            login: (token: string, user: User) => {
                localStorage.setItem('token', token);
                set({ token, user, isAuthenticated: true });
            },
            logout: () => {
                localStorage.removeItem('token');
                set({ token: null, user: null, isAuthenticated: false });
            },
            checkAuth: async () => {
                const token = localStorage.getItem('token');
                if (token) {
                    try {
                        // Optimistically set token if exists, verification happens via API calls mostly
                        // but we can call getMe to be sure
                        set({ token, isAuthenticated: true });
                        const user = await authApi.getMe();
                        set({ user, isAuthenticated: true });
                    } catch (error) {
                        get().logout();
                    }
                } else {
                    get().logout();
                }
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
        }
    )
);

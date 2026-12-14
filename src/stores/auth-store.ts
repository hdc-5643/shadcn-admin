import { create } from 'zustand'

export interface AuthUser {
  id: number
  username: string
  email: string
  display_name: string | null
  role: string
  is_active: boolean
  avatar_url?: string | null
}

interface AuthState {
  auth: {
    user: AuthUser | null
    accessToken: string
    isAuthenticated: boolean
    isInitializing: boolean
    setUser: (user: AuthUser | null) => void
    setAccessToken: (accessToken: string) => void
    setSession: (accessToken: string, user: AuthUser) => void
    setInitializing: (isInitializing: boolean) => void
    clearSession: () => void
    reset: () => void
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  auth: {
    user: null,
    accessToken: '',
    isAuthenticated: false,
    isInitializing: true,
    setUser: (user) =>
      set((state) => ({
        auth: {
          ...state.auth,
          user,
          isAuthenticated: Boolean(user && state.auth.accessToken),
        },
      })),
    setAccessToken: (accessToken) =>
      set((state) => ({
        auth: {
          ...state.auth,
          accessToken,
          isAuthenticated: Boolean(accessToken && state.auth.user),
        },
      })),
    setSession: (accessToken, user) =>
      set((state) => ({
        auth: {
          ...state.auth,
          accessToken,
          user,
          isAuthenticated: true,
        },
      })),
    setInitializing: (isInitializing) =>
      set((state) => ({ auth: { ...state.auth, isInitializing } })),
    clearSession: () =>
      set((state) => ({
        auth: {
          ...state.auth,
          user: null,
          accessToken: '',
          isAuthenticated: false,
        },
      })),
    reset: () => useAuthStore.getState().auth.clearSession(),
  },
}))

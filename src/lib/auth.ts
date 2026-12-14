import { apiClient, refreshAccessToken } from '@/lib/api-client'
import { useAuthStore, type AuthUser } from '@/stores/auth-store'

type LoginResponse = {
  access_token: string
  token_type: string
  expires_in: number
  user: AuthUser
}

export async function login(username: string, password: string) {
  const { data } = await apiClient.post<LoginResponse>('/auth/login', {
    username,
    password,
  })
  useAuthStore.getState().auth.setSession(data.access_token, data.user)
  return data.user
}

export async function getCurrentUser() {
  const { data } = await apiClient.get<AuthUser>('/auth/me')
  useAuthStore.getState().auth.setUser(data)
  return data
}

export async function restoreSession() {
  const auth = useAuthStore.getState().auth
  auth.setInitializing(true)
  try {
    await refreshAccessToken()
    await getCurrentUser()
  } catch {
    auth.clearSession()
  } finally {
    useAuthStore.getState().auth.setInitializing(false)
  }
}

export async function logout() {
  try {
    await apiClient.post('/auth/logout')
  } finally {
    useAuthStore.getState().auth.clearSession()
  }
}

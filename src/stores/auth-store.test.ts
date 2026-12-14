import { beforeEach, describe, expect, it } from 'vitest'
import { useAuthStore } from './auth-store'

const sampleUser = {
  id: 1,
  username: 'user',
  email: 'user@example.com',
  display_name: 'Test User',
  role: 'user',
  is_active: true,
}

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.getState().auth.clearSession()
    useAuthStore.getState().auth.setInitializing(true)
  })

  it('keeps access tokens in memory only', () => {
    useAuthStore.getState().auth.setAccessToken('session-token')

    expect(useAuthStore.getState().auth.accessToken).toBe('session-token')
    expect(document.cookie).not.toContain('session-token')
  })

  it('sets and clears an authenticated session', () => {
    useAuthStore.getState().auth.setSession('session-token', sampleUser)

    expect(useAuthStore.getState().auth.user).toEqual(sampleUser)
    expect(useAuthStore.getState().auth.isAuthenticated).toBe(true)

    useAuthStore.getState().auth.clearSession()

    expect(useAuthStore.getState().auth.user).toBeNull()
    expect(useAuthStore.getState().auth.accessToken).toBe('')
    expect(useAuthStore.getState().auth.isAuthenticated).toBe(false)
  })

  it('tracks session initialization', () => {
    useAuthStore.getState().auth.setInitializing(false)
    expect(useAuthStore.getState().auth.isInitializing).toBe(false)
  })
})

import { useCallback, useEffect, useMemo, useState } from 'react'
import { AUTH_CLEARED_EVENT } from '../services/apiClient'
import {
  getStoredSession,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService'
import { AuthContext } from './authContextValue'

/**
 * Provides sign-in state for traveler and admin pages, synchronized with W2 token sessions.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession()?.user ?? null)

  useEffect(() => {
    const handleAuthCleared = () => {
      setUser(null)
    }
    window.addEventListener(AUTH_CLEARED_EVENT, handleAuthCleared)
    return () => {
      window.removeEventListener(AUTH_CLEARED_EVENT, handleAuthCleared)
    }
  }, [])

  const login = useCallback(async (credentials) => {
    const result = await loginUser(credentials)
    setUser(result.user)
    return result
  }, [])

  const register = useCallback(async (details) => {
    const result = await registerUser(details)
    if (result.token && result.user) {
      setUser(result.user)
    }
    return result
  }, [])

  const logout = useCallback(async () => {
    await logoutUser()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      authMode: 'api',
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
    }),
    [user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

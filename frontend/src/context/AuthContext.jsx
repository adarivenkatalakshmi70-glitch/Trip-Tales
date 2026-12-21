import { useCallback, useEffect, useMemo, useState } from 'react'
import { SESSION_EXPIRED_EVENT } from '../services/apiClient'
import {
  getStoredSession,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService'
import { AuthContext } from './authContextValue'

/**
 * Provides authentication state to traveler and admin routes.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession()?.user ?? null)

  useEffect(() => {
    const signOut = () => setUser(null)
    window.addEventListener(SESSION_EXPIRED_EVENT, signOut)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, signOut)
  }, [])

  const login = useCallback(async (credentials) => {
    const result = await loginUser(credentials)
    setUser(result.user)
    return result
  }, [])

  const register = useCallback(async (details) => {
    const result = await registerUser(details)
    setUser(result.user)
    return result
  }, [])

  const logout = useCallback(() => {
    logoutUser()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
    }),
    [user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

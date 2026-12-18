import { useCallback, useMemo, useState } from 'react'
import {
  getStoredSession,
  loginUser,
  logoutUser,
} from '../services/authService'
import { AuthContext } from './authContextValue'

/**
 * Provides authentication state across Admin Dashboard routes.
 */
export function AuthProvider({ children }) {
  const initialSession = useMemo(() => getStoredSession(), [])
  const [user, setUser] = useState(initialSession?.user ?? null)
  const [authMode, setAuthMode] = useState(
    initialSession?.token?.startsWith('preview-token-') ? 'local-preview' : 'api',
  )

  const login = useCallback(async (credentials) => {
    const result = await loginUser(credentials)
    setUser(result.user)
    setAuthMode(result.mode)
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
      authMode,
      login,
      logout,
    }),
    [user, authMode, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

import { useCallback, useMemo, useState } from 'react'
import {
  getStoredSession,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService'
import { AuthContext } from './authContextValue'

/**
 * Provides traveler authentication state across all W4 routes.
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

  const register = useCallback(async (details) => {
    const result = await registerUser(details)
    setUser(result.user)
    setAuthMode(result.mode)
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
      authMode,
      login,
      register,
      logout,
    }),
    [user, authMode, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

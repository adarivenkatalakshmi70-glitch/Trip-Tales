import {
  apiClient,
  extractApiErrorMessage,
  isBackendUnavailable,
  STORAGE_KEYS,
} from './apiClient'

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@triptales.in',
  password: 'AdminIndia@2026',
}

const DEMO_SEED_USERS = [
  {
    user_id: 1,
    name: 'Trip Tales Admin',
    email: DEMO_ADMIN_CREDENTIALS.email,
    phone: '+919876543210',
    role: 'admin',
    password: DEMO_ADMIN_CREDENTIALS.password,
  },
  {
    user_id: 2,
    name: 'Asha Rao',
    email: 'asha@example.com',
    phone: '9876543210',
    role: 'user',
    password: 'example-password-1',
  },
]

function readLocalUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.usersDb)
    const parsed = raw ? JSON.parse(raw) : []
    if (Array.isArray(parsed) && parsed.length > 0) {
      const hasAdmin = parsed.some((u) => u.role === 'admin')
      if (hasAdmin) return parsed
      const merged = [DEMO_SEED_USERS[0], ...parsed]
      localStorage.setItem(STORAGE_KEYS.usersDb, JSON.stringify(merged))
      return merged
    }
  } catch {
    // ignore corrupted local storage
  }
  localStorage.setItem(STORAGE_KEYS.usersDb, JSON.stringify(DEMO_SEED_USERS))
  return DEMO_SEED_USERS
}

function sanitizeUser(user) {
  if (!user) return null
  return {
    user_id: user.user_id ?? user.id ?? 0,
    name: user.name || user.full_name || user.username || 'Admin',
    email: user.email || '',
    phone: user.phone || '',
    role: user.role || 'user',
  }
}

export function getStoredSession() {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.token)
    const rawUser = localStorage.getItem(STORAGE_KEYS.user)
    if (!token || !rawUser) return null
    return { token, user: JSON.parse(rawUser) }
  } catch {
    return null
  }
}

function persistSession(token, user) {
  localStorage.setItem(STORAGE_KEYS.token, token)
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.token)
  localStorage.removeItem(STORAGE_KEYS.user)
}

/**
 * Authenticate via W2 Django REST API (POST /api/auth/login) with
 * automatic local-preview fallback when the backend is offline.
 */
export async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase()

  try {
    const response = await apiClient.post('/auth/login', {
      email: normalizedEmail,
      password,
    })
    const payload = response.data?.data || response.data || {}
    const user = sanitizeUser(payload.user)
    const token = payload.token || payload.access
    if (!user || !token) {
      throw new Error('Unexpected login response from server.')
    }
    persistSession(token, user)
    return { user, token, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Invalid email or password.'), {
        cause: error,
      })
    }

    const users = readLocalUsers()
    const matched = users.find(
      (item) =>
        item.email.toLowerCase() === normalizedEmail && item.password === password,
    )
    if (!matched) {
      throw new Error('Invalid email or password.', { cause: error })
    }
    const safeUser = sanitizeUser(matched)
    const token = `preview-token-${safeUser.user_id}`
    persistSession(token, safeUser)
    return { user: safeUser, token, mode: 'local-preview' }
  }
}

export function logoutUser() {
  clearSession()
}

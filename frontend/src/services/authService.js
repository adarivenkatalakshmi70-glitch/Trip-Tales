import {
  apiClient,
  clearStoredAuthSession,
  extractApiErrorMessage,
  STORAGE_KEYS,
} from './apiClient'

function sanitizeUser(user) {
  if (
    !user ||
    typeof user !== 'object' ||
    user.user_id === undefined ||
    user.user_id === null ||
    typeof user.name !== 'string' ||
    typeof user.email !== 'string'
  ) {
    return null
  }

  return {
    id: user.user_id,
    user_id: user.user_id,
    name: user.name,
    full_name: user.name,
    email: user.email,
    phone: user.phone || '',
    role: user.role || 'traveler',
  }
}

export function getStoredSession() {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.token)
    const rawUser = localStorage.getItem(STORAGE_KEYS.user)
    if (!token || !rawUser) return null
    const parsedUser = JSON.parse(rawUser)
    const user = sanitizeUser(parsedUser)
    if (!user) return null
    return { token, user }
  } catch {
    return null
  }
}

function persistSession(token, user) {
  localStorage.setItem(STORAGE_KEYS.token, token)
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
}

export function clearSession() {
  clearStoredAuthSession()
}

/**
 * Register a traveler via W2 API:
 * POST /api/auth/register { name, email, phone, password } -> { token, user }
 */
export async function registerUser({ name, fullName, email, phone, password }) {
  const payload = {
    name: String(name ?? fullName ?? '').trim(),
    email: String(email || '').trim().toLowerCase(),
    phone: String(phone || '').trim(),
    password,
  }

  try {
    const response = await apiClient.post('/api/auth/register', payload)
    const data = response.data?.data
    const safeUser = sanitizeUser(data?.user)
    const token = data?.token

    if (typeof token !== 'string' || !token.trim() || !safeUser) {
      throw new Error('Registration response did not include the expected token and user profile.')
    }

    persistSession(token, safeUser)
    return {
      user: safeUser,
      token,
      mode: 'api',
    }
  } catch (error) {
    throw new Error(extractApiErrorMessage(error, 'Registration failed. Please check your inputs.'), {
      cause: error,
    })
  }
}

/**
 * Authenticate a traveler via W2 API:
 * POST /api/auth/login { email, password } -> { token, user }
 */
export async function loginUser({ email, identifier, password }) {
  const cleanEmail = String(email ?? identifier ?? '').trim().toLowerCase()

  try {
    const response = await apiClient.post('/api/auth/login', {
      email: cleanEmail,
      password,
    })
    const data = response.data?.data
    const token = data?.token
    const safeUser = sanitizeUser(data?.user)

    if (typeof token !== 'string' || !token.trim() || !safeUser) {
      throw new Error('Login response did not include the expected token and user profile.')
    }

    persistSession(token, safeUser)
    return { user: safeUser, token, mode: 'api' }
  } catch (error) {
    if (error?.response?.status === 401) {
      throw new Error(
        extractApiErrorMessage(error, 'Invalid email address or password.'),
        { cause: error },
      )
    }
    throw new Error(extractApiErrorMessage(error, 'Sign in failed. Please try again.'), {
      cause: error,
    })
  }
}

export async function logoutUser() {
  clearStoredAuthSession()
}

import {
  apiClient,
  extractApiErrorMessage,
  isBackendUnavailable,
  STORAGE_KEYS,
} from './apiClient'

const DEMO_SEED_USER = {
  id: 'usr-demo-nirmalya',
  username: 'nirmalya_travels',
  full_name: 'Nirmalya Raja',
  email: 'work.nirmalyaraja@gmail.com',
  phone: '9932218464',
  city: 'Kolkata',
  role: 'traveler',
}

function readLocalUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.usersDb)
    const parsed = raw ? JSON.parse(raw) : []
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // ignore corrupted local storage
  }
  const initial = [{ ...DEMO_SEED_USER, password: 'WanderIndia@2026' }]
  localStorage.setItem(STORAGE_KEYS.usersDb, JSON.stringify(initial))
  return initial
}

function saveLocalUsers(users) {
  localStorage.setItem(STORAGE_KEYS.usersDb, JSON.stringify(users))
}

function sanitizeUser(user) {
  if (!user) return null
  return {
    id: user.id ?? user.user_id ?? 'usr-traveler',
    username: user.username || user.email?.split('@')[0] || 'traveler',
    full_name: user.full_name || user.name || user.username || 'Traveler',
    email: user.email || '',
    phone: user.phone || '',
    city: user.city || 'Kolkata',
    role: user.role || 'traveler',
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

export const DEMO_CREDENTIALS = {
  email: DEMO_SEED_USER.email,
  password: 'WanderIndia@2026',
}

/**
 * Register a traveler via W2 Django REST API (/auth/register/) with
 * automatic local preview fallback when the backend is unavailable.
 */
export async function registerUser({ username, email, password, fullName, phone, city }) {
  try {
    const response = await apiClient.post('/auth/register/', {
      username,
      email,
      password,
      full_name: fullName,
      phone,
      city,
      role: 'traveler',
    })
    const payload = response.data || {}
    const user = sanitizeUser(payload.user || { username, email, full_name: fullName, phone, city })
    const token = payload.access || payload.token || `api-session-${Date.now()}`
    persistSession(token, user)
    return { user, token, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Registration failed.'), { cause: error })
    }

    const users = readLocalUsers()
    const normalizedEmail = email.trim().toLowerCase()
    const normalizedUsername = username.trim().toLowerCase()
    const exists = users.some(
      (item) =>
        item.email.toLowerCase() === normalizedEmail ||
        item.username.toLowerCase() === normalizedUsername,
    )
    if (exists) {
      throw new Error('An account with this email or username already exists.', { cause: error })
    }

    const created = {
      id: `usr-${Date.now()}`,
      username: username.trim(),
      full_name: fullName?.trim() || username.trim(),
      email: normalizedEmail,
      phone: phone?.trim() || '',
      city: city?.trim() || 'Kolkata',
      role: 'traveler',
      password,
    }
    saveLocalUsers([...users, created])
    const safeUser = sanitizeUser(created)
    const token = `preview-token-${created.id}`
    persistSession(token, safeUser)
    return { user: safeUser, token, mode: 'local-preview' }
  }
}

/**
 * Authenticate a traveler via W2 Django REST API (/auth/login/) with
 * automatic local preview fallback when the backend is unavailable.
 */
export async function loginUser({ identifier, password }) {
  try {
    const response = await apiClient.post('/auth/login/', {
      username: identifier,
      email: identifier,
      password,
    })
    const payload = response.data || {}
    const user = sanitizeUser(payload.user || { email: identifier, username: identifier })
    const token = payload.access || payload.token || `api-session-${Date.now()}`
    persistSession(token, user)
    return { user, token, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Invalid credentials.'), { cause: error })
    }

    const users = readLocalUsers()
    const needle = identifier.trim().toLowerCase()
    const matched = users.find(
      (item) =>
        (item.email.toLowerCase() === needle || item.username.toLowerCase() === needle) &&
        item.password === password,
    )
    if (!matched) {
      throw new Error('Invalid email/username or password.', { cause: error })
    }
    const safeUser = sanitizeUser(matched)
    const token = `preview-token-${matched.id}`
    persistSession(token, safeUser)
    return { user: safeUser, token, mode: 'local-preview' }
  }
}

export async function logoutUser() {
  try {
    await apiClient.post('/auth/logout/')
  } catch {
    // Ignore network failures during client sign-out
  }
  clearSession()
}

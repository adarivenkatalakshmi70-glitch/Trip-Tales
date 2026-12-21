import { apiClient, toApiError, STORAGE_KEYS } from './apiClient'

/** Map the API's user into the shape the screens use. */
function toUser(user) {
  return {
    id: user.user_id,
    username: user.email.split('@')[0],
    full_name: user.name,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  }
}

export function getStoredSession() {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.token)
    const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.user))
    if (!token || !user) return null
    return { token, user }
  } catch {
    return null
  }
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.token)
  localStorage.removeItem(STORAGE_KEYS.user)
}

async function startSession(path, body, fallback) {
  try {
    const response = await apiClient.post(path, body)
    const { token, user } = response.data.data
    const sessionUser = toUser(user)
    localStorage.setItem(STORAGE_KEYS.token, token)
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(sessionUser))
    return { user: sessionUser, token }
  } catch (error) {
    throw toApiError(error, fallback)
  }
}

export function registerUser({ name, email, phone, password }) {
  return startSession('/auth/register', { name, email, phone, password }, 'Registration failed.')
}

export function loginUser({ email, password }) {
  return startSession('/auth/login', { email, password }, 'Sign in failed.')
}

/** The API has no logout endpoint: forgetting the token is enough. */
export function logoutUser() {
  clearSession()
}

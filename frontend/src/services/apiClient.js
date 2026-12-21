import axios from 'axios'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export const STORAGE_KEYS = {
  token: 'trip_tales_auth_token',
  user: 'trip_tales_auth_user',
}

export const SESSION_EXPIRED_EVENT = 'trip-tales:session-expired'

/** Shared Axios instance for the Django API. URLs have no trailing slash. */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.token)
  if (token) config.headers.Authorization = `Token ${token}`
  return config
})

// A token the server no longer accepts is thrown away. Public pages are then
// loaded again without it.
apiClient.interceptors.response.use(undefined, (error) => {
  const { config, response } = error
  const hadToken = Boolean(config?.headers?.Authorization)
  if (response?.status === 401 && hadToken && !config.url.startsWith('/auth/')) {
    localStorage.removeItem(STORAGE_KEYS.token)
    localStorage.removeItem(STORAGE_KEYS.user)
    window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
    if (config.method === 'get' && !config.retried) {
      delete config.headers.Authorization
      return apiClient({ ...config, retried: true })
    }
  }
  return Promise.reject(error)
})

/** Turn the API's {success, message, errors} reply into one readable Error. */
export function toApiError(error, fallback = 'Something went wrong. Please try again.') {
  const data = error?.response?.data
  const fieldErrors = {}
  for (const [key, value] of Object.entries(data?.errors || {})) {
    fieldErrors[key] = String(Array.isArray(value) ? value[0] : value)
  }

  let message = Object.values(fieldErrors)[0] || data?.message || fallback
  if (!error?.response) {
    message = 'Cannot reach the Trip Tales server. Check that the backend is running.'
  }

  const result = new Error(message, { cause: error })
  result.status = error?.response?.status
  result.fieldErrors = fieldErrors
  return result
}

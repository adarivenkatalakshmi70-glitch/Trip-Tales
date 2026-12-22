import axios from 'axios'

const rawConfiguredBase = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '')

// Endpoints start with /api, so drop it from a configured base URL that has it.
export const API_BASE_URL = rawConfiguredBase.endsWith('/api')
  ? rawConfiguredBase.slice(0, -4)
  : rawConfiguredBase

export const STORAGE_KEYS = {
  token: 'trip_tales_auth_token',
  user: 'trip_tales_auth_user',
  packagesCache: 'trip_tales_confirmed_packages_cache_v1',
  bookingsDb: 'trip_tales_local_bookings_v2',
  reviewsDb: 'trip_tales_local_reviews_v1',
  reviewVotesDb: 'trip_tales_review_votes_v1',
  reviewReportsDb: 'trip_tales_review_reports_v1',
  wishlistDb: 'trip_tales_wishlist_v1',
  tripsDb: 'trip_tales_saved_trips_v1',
  preferencesDb: 'trip_tales_global_preferences_v1',
}

export const AUTH_CLEARED_EVENT = 'trip-tales:auth-cleared'

export function clearStoredAuthSession() {
  localStorage.removeItem(STORAGE_KEYS.token)
  localStorage.removeItem(STORAGE_KEYS.user)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(AUTH_CLEARED_EVENT))
  }
}

/**
 * Shared Axios instance configured for Trip Tales W2 REST APIs.
 * Base URL: http://localhost:8000 · Auth header: Token <token> · No trailing slashes.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const reqUrl = String(config.url || '').split('?')[0]
  const isPublicAuthRequest = /^\/?api\/auth\/(login|register)$/.test(reqUrl)

  // Always allow Login / Registration to proceed cleanly even if an old token is in storage
  if (isPublicAuthRequest) {
    if (config.headers?.Authorization) {
      delete config.headers.Authorization
    }
    return config
  }

  const token = localStorage.getItem(STORAGE_KEYS.token)
  if (token) {
    config.headers.Authorization = `Token ${token}`
  }
  return config
})

// A token the server no longer accepts is thrown away. Public pages are then
// loaded again without it.
apiClient.interceptors.response.use(undefined, (error) => {
  const { config, response } = error
  if (response?.status === 401 && config?.headers?.Authorization) {
    clearStoredAuthSession()
    if (config.method === 'get' && !config.retried) {
      delete config.headers.Authorization
      return apiClient({ ...config, retried: true })
    }
  }
  return Promise.reject(error)
})

export function isBackendUnavailable(error) {
  if (!error) return false
  return (
    !error.response ||
    error.code === 'ERR_NETWORK' ||
    error.code === 'ECONNABORTED' ||
    error.response.status === 404
  )
}

export function extractApiErrorMessage(
  error,
  fallback = 'Something went wrong. Please try again.',
) {
  if (!error) return fallback

  if (!error.response) {
    const isNetworkError =
      error.isAxiosError ||
      error.request ||
      error.code === 'ERR_NETWORK' ||
      error.code === 'ECONNABORTED'

    if (!isNetworkError) return error.message || fallback

    const reqUrl = String(error?.config?.url || '')
    if (reqUrl.includes('/api/packages')) {
      return 'Package availability is temporarily unavailable. You can still explore destinations and plan your trip.'
    }
    return 'Service is temporarily unavailable. Please verify your connection and try again shortly.'
  }

  if (error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') {
    return 'Service is temporarily unavailable. Please verify your connection and try again shortly.'
  }

  const status = error.response.status
  const data = error.response.data

  if (typeof data === 'string' && data.trim()) return data.trim()
  if (data?.errors && typeof data.errors === 'object') {
    const firstKey = Object.keys(data.errors)[0]
    const firstValue = data.errors[firstKey]
    if (Array.isArray(firstValue) && firstValue[0]) {
      return `${firstKey}: ${firstValue[0]}`
    }
    if (typeof firstValue === 'string' && firstValue.trim()) {
      return `${firstKey}: ${firstValue}`
    }
  }
  if (data?.message) return String(data.message)
  if (data?.detail) return String(data.detail)
  if (data?.error) return String(data.error)

  if (data && typeof data === 'object') {
    if (Array.isArray(data.non_field_errors) && data.non_field_errors[0]) {
      return String(data.non_field_errors[0])
    }
    const firstKey = Object.keys(data)[0]
    const firstVal = data[firstKey]
    if (Array.isArray(firstVal) && firstVal[0]) return `${firstKey}: ${firstVal[0]}`
    if (typeof firstVal === 'string' && firstVal.trim()) return `${firstKey}: ${firstVal}`
  }

  switch (status) {
    case 400:
      return 'Invalid request details. Please verify your inputs and try again.'
    case 401:
      return 'Authentication required or session expired. Please sign in again.'
    case 403:
      return 'You do not have permission to perform this action.'
    case 404:
      return 'Requested resource was not found on the server.'
    default:
      if (status >= 500) {
        return 'A server error occurred while processing your request. Please try again shortly.'
      }
      return error?.message || fallback
  }
}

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

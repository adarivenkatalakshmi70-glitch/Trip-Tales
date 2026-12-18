import axios from 'axios'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export const STORAGE_KEYS = {
  token: 'trip_tales_auth_token',
  user: 'trip_tales_auth_user',
  usersDb: 'trip_tales_local_users_v2',
  packagesDb: 'trip_tales_local_packages_v2',
  bookingsDb: 'trip_tales_local_bookings_v2',
}

/**
 * Shared Axios instance configured for Django REST Framework (W2/W3 APIs).
 * Uses `Authorization: Token <token>` and no trailing slashes per W2/W3 contract.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.token)
  if (token) {
    config.headers.Authorization = `Token ${token}`
  }
  return config
})

export function isBackendUnavailable(error) {
  if (!error) return false
  return (
    !error.response ||
    error.code === 'ERR_NETWORK' ||
    error.code === 'ECONNABORTED'
  )
}

export function extractApiErrorMessage(
  error,
  fallback = 'Something went wrong. Please try again.',
) {
  const data = error?.response?.data
  if (typeof data === 'string' && data.trim()) return data
  if (data?.errors && typeof data.errors === 'object') {
    const firstKey = Object.keys(data.errors)[0]
    const firstVal = data.errors[firstKey]
    if (Array.isArray(firstVal) && firstVal[0]) return `${firstKey}: ${firstVal[0]}`
    if (typeof firstVal === 'string') return `${firstKey}: ${firstVal}`
  }
  if (data?.message) return String(data.message)
  if (data?.detail) return String(data.detail)
  return error?.message || fallback
}

export function extractApiFieldErrors(error) {
  const errors = error?.response?.data?.errors
  if (!errors || typeof errors !== 'object') return {}
  const mapped = {}
  for (const [key, val] of Object.entries(errors)) {
    mapped[key] = Array.isArray(val) ? String(val[0] || '') : String(val || '')
  }
  return mapped
}

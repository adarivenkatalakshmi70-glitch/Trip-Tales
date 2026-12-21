import { apiClient, extractApiErrorMessage, isBackendUnavailable, STORAGE_KEYS } from './apiClient'

/**
 * Normalize a saved wishlist entry ({ type: 'destination' | 'attraction', slug, savedAt }).
 */
function normalizeEntry(entry) {
  if (!entry || !entry.slug) return null
  return {
    type: entry.type === 'attraction' ? 'attraction' : 'destination',
    slug: String(entry.slug).trim().toLowerCase(),
    savedAt: entry.savedAt || new Date().toISOString(),
  }
}

export function readLocalWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.wishlistDb)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map(normalizeEntry).filter(Boolean)
  } catch {
    return []
  }
}

export function writeLocalWishlist(items) {
  try {
    localStorage.setItem(STORAGE_KEYS.wishlistDb, JSON.stringify(items))
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Fetch saved destinations & attractions from Django API when available,
 * falling back cleanly to local persistence.
 */
export async function fetchWishlistItems() {
  const localItems = readLocalWishlist()
  try {
    const response = await apiClient.get('/community/wishlist/')
    const rawList = Array.isArray(response.data)
      ? response.data
      : response.data?.results || []
    const normalized = rawList.map(normalizeEntry).filter(Boolean)
    return { items: normalized, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to load saved places.'), {
        cause: error,
      })
    }
    return { items: localItems, mode: 'local-preview' }
  }
}

/**
 * Persist a wishlist add/remove action locally and sync to Django API if reachable.
 */
export async function persistWishlistToggle({ type, slug, nextSaved, currentItems }) {
  const normalizedType = type === 'attraction' ? 'attraction' : 'destination'
  const normalizedSlug = String(slug || '').trim().toLowerCase()

  const filtered = currentItems.filter(
    (item) => !(item.type === normalizedType && item.slug === normalizedSlug),
  )

  const updated = nextSaved
    ? [
        {
          type: normalizedType,
          slug: normalizedSlug,
          savedAt: new Date().toISOString(),
        },
        ...filtered,
      ]
    : filtered

  writeLocalWishlist(updated)

  try {
    if (nextSaved) {
      await apiClient.post('/community/wishlist/', {
        item_type: normalizedType,
        slug: normalizedSlug,
      })
    } else {
      await apiClient.delete(`/community/wishlist/${normalizedType}/${normalizedSlug}/`)
    }
    return { items: updated, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to update saved list.'), {
        cause: error,
      })
    }
    return { items: updated, mode: 'local-preview' }
  }
}

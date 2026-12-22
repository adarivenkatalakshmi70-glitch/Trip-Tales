import { useCallback, useMemo, useState } from 'react'
import {
  persistWishlistToggle,
  readLocalWishlist,
  writeLocalWishlist,
} from '../services/wishlistService'
import { WishlistContext } from './wishlistContextValue'

/**
 * Provides persistent Saved Destinations & Attractions state across the application.
 */
export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => readLocalWishlist())

  const isSaved = useCallback(
    (type, slug) => {
      const normalizedSlug = String(slug || '').trim().toLowerCase()
      return items.some((item) => item.type === type && item.slug === normalizedSlug)
    },
    [items],
  )

  const toggleSaved = useCallback(
    async (type, slug) => {
      const normalizedSlug = String(slug || '').trim().toLowerCase()
      const currentlySaved = items.some(
        (item) => item.type === type && item.slug === normalizedSlug,
      )
      const nextSaved = !currentlySaved
      const result = await persistWishlistToggle({
        type,
        slug: normalizedSlug,
        nextSaved,
        currentItems: items,
      })
      setItems(result.items)
      return nextSaved
    },
    [items],
  )

  const clearWishlist = useCallback(() => {
    writeLocalWishlist([])
    setItems([])
  }, [])

  const value = useMemo(
    () => ({
      items,
      totalCount: items.length,
      destinationSlugs: items.filter((i) => i.type === 'destination').map((i) => i.slug),
      attractionSlugs: items.filter((i) => i.type === 'attraction').map((i) => i.slug),
      isSaved,
      toggleSaved,
      clearWishlist,
    }),
    [items, isSaved, toggleSaved, clearWishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

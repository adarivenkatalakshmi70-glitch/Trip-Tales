import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchPackages } from '../services/packageService'
import { CompareContext } from './compareContextValue'

const COMPARE_STORAGE_KEY = 'trip_tales_compare_pkgs_v1'
const MAX_COMPARE = 3

function readStoredCompare() {
  try {
    const raw = localStorage.getItem(COMPARE_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.map(String).slice(0, MAX_COMPARE) : []
  } catch {
    return []
  }
}

function writeStoredCompare(ids) {
  try {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage quota issues safely
  }
}

/**
 * Provides persistent side-by-side Package Comparison state synced against live W2 packages.
 */
export function CompareProvider({ children }) {
  const [compareSlugs, setCompareSlugs] = useState(() => readStoredCompare())
  const [livePackages, setLivePackages] = useState([])

  useEffect(() => {
    let active = true
    fetchPackages()
      .then(({ items }) => {
        if (active) setLivePackages(items)
      })
      .catch(() => {
        // Keep previously loaded items or empty safely; PackagesPage surfaces API errors
      })
    return () => {
      active = false
    }
  }, [])

  const isComparing = useCallback(
    (idOrSlug) => compareSlugs.includes(String(idOrSlug)),
    [compareSlugs],
  )

  const toggleCompare = useCallback((idOrSlug) => {
    const key = String(idOrSlug)
    setCompareSlugs((prev) => {
      let next
      if (prev.includes(key)) {
        next = prev.filter((item) => item !== key)
      } else if (prev.length >= MAX_COMPARE) {
        next = [...prev.slice(1), key]
      } else {
        next = [...prev, key]
      }
      writeStoredCompare(next)
      return next
    })
  }, [])

  const removeCompare = useCallback((idOrSlug) => {
    const key = String(idOrSlug)
    setCompareSlugs((prev) => {
      const next = prev.filter((item) => item !== key)
      writeStoredCompare(next)
      return next
    })
  }, [])

  const clearCompare = useCallback(() => {
    writeStoredCompare([])
    setCompareSlugs([])
  }, [])

  const comparedPackages = useMemo(() => {
    return compareSlugs
      .map((key) =>
        livePackages.find((p) => String(p.id) === key || String(p.slug) === key),
      )
      .filter(Boolean)
  }, [compareSlugs, livePackages])

  const value = useMemo(
    () => ({
      compareSlugs,
      comparedPackages,
      compareCount: comparedPackages.length,
      maxCompare: MAX_COMPARE,
      isComparing,
      toggleCompare,
      removeCompare,
      clearCompare,
    }),
    [compareSlugs, comparedPackages, isComparing, toggleCompare, removeCompare, clearCompare],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

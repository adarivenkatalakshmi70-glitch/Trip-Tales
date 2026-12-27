import { useState } from 'react'
import { FALLBACK_BY_REGION } from '../../data/mediaAssets'

function isUsableImageUrl(value) {
  if (!value || typeof value !== 'string') return false
  const normalized = value.trim().toLowerCase()
  if (!normalized) return false
  if (/(api[_\s-]?key|key\s*not\s*found|unauthorized|forbidden|missing[_\s-]?key)/i.test(normalized)) {
    return false
  }
  return true
}

/**
 * Multi-tier resilient image wrapper:
 * 1. Tries `src` (if valid URL/asset)
 * 2. On network error, blocked host, or degenerate <16px placeholder, falls back to regional `fallbackSrc`
 * 3. If `fallbackSrc` itself is external & fails, falls back safely to bundled local asset `FALLBACK_BY_REGION.india`
 */
export function EditorialImage({
  src,
  fallbackSrc = FALLBACK_BY_REGION.india,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  ...props
}) {
  const [failedUrls, setFailedUrls] = useState([])

  const localSafeDefault = FALLBACK_BY_REGION.india
  const primaryUsable = isUsableImageUrl(src) && !failedUrls.includes(src)
  const fallbackUsable = isUsableImageUrl(fallbackSrc) && !failedUrls.includes(fallbackSrc)

  const effectiveSrc = primaryUsable
    ? src
    : fallbackUsable
      ? fallbackSrc
      : localSafeDefault

  const isUsingFallback = effectiveSrc !== src

  const handleTriggerFallback = () => {
    if (effectiveSrc && effectiveSrc !== localSafeDefault && !failedUrls.includes(effectiveSrc)) {
      setFailedUrls((prev) => [...prev, effectiveSrc])
    }
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt || ''}
      data-fallback-active={isUsingFallback ? 'true' : 'false'}
      className={className}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={handleTriggerFallback}
      onLoad={(event) => {
        const img = event.currentTarget
        if (img.naturalWidth < 16 || img.naturalHeight < 16) {
          handleTriggerFallback()
        }
      }}
      {...props}
    />
  )
}

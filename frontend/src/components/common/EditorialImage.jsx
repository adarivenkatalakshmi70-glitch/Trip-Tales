import { useState } from 'react'
import { FALLBACK_BY_REGION } from '../../data/mediaAssets'

/**
 * Image wrapper that guarantees graceful local fallback if an external media host is unavailable.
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
  const [failedSrc, setFailedSrc] = useState(null)
  const effectiveSrc = failedSrc === src ? fallbackSrc : src

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={() => {
        if (effectiveSrc !== fallbackSrc) {
          setFailedSrc(src)
        }
      }}
      {...props}
    />
  )
}

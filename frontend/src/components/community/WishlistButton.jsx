import { Bookmark } from 'lucide-react'
import { useWishlist } from '../../hooks'
import './WishlistButton.css'

/**
 * Reusable Save / Wishlist toggle button for Destinations and Attractions.
 */
export function WishlistButton({
  type,
  slug,
  label,
  variant = 'pill',
  stopPropagation = false,
  className = '',
}) {
  const { isSaved, toggleSaved } = useWishlist()
  const saved = isSaved(type, slug)

  const handleClick = (event) => {
    if (stopPropagation) {
      event.preventDefault()
      event.stopPropagation()
    }
    toggleSaved(type, slug)
  }

  const ariaLabel = saved
    ? `Remove ${label || type} from saved list`
    : `Save ${label || type} to wishlist`

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`tt-wish-btn tt-wish-btn--${variant} ${saved ? 'is-saved' : ''} ${className}`.trim()}
    >
      <Bookmark
        size={variant === 'icon' ? 16 : 15}
        strokeWidth={1.85}
        fill={saved ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
      {variant !== 'icon' && <span>{saved ? 'Saved' : 'Save'}</span>}
    </button>
  )
}

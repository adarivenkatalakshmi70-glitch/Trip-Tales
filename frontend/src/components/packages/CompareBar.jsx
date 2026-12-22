import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Scale, Trash2, X } from 'lucide-react'
import { useCompare, usePreferences } from '../../hooks'
import './CompareBar.css'

/**
 * Persistent floating package comparison bar shown when packages are selected.
 */
export function CompareBar() {
  const { pathname } = useLocation()
  const { comparedPackages, compareCount, removeCompare, clearCompare } =
    useCompare()
  const { formatPrice } = usePreferences()

  if (compareCount === 0 || pathname === '/compare') {
    return null
  }

  return (
    <aside className="tt-compare-bar" aria-label="Selected packages for comparison">
      <div className="tt-container tt-compare-bar__inner">
        <div className="tt-compare-bar__label">
          <Scale size={16} strokeWidth={1.85} aria-hidden="true" />
          <span>Selected Journeys</span>
        </div>

        <div className="tt-compare-bar__chips">
          {comparedPackages.map((pkg) => (
            <div key={pkg.slug} className="tt-compare-chip">
              <div className="tt-compare-chip__info">
                <strong>{pkg.destination}</strong>
                <span>{formatPrice(pkg.price)}</span>
              </div>
              <button
                type="button"
                onClick={() => removeCompare(pkg.slug)}
                aria-label={`Remove ${pkg.name} from compare`}
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>

        <div className="tt-compare-bar__actions">
          <button
            type="button"
            onClick={clearCompare}
            className="tt-compare-bar__clear"
            aria-label="Clear compare list"
          >
            <Trash2 size={14} />
            <span>Clear</span>
          </button>

          <Link to="/compare" className="tt-btn tt-btn--marigold tt-compare-bar__go">
            <span>Compare Side-by-Side</span>
            <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  )
}
